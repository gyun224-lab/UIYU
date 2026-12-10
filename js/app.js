/* 앱 엔진: 상태 저장, 화면 그리기, 클릭 처리 — 페이지 스크립트 다음에 불러옵니다 */
const PAGE=document.body.dataset.page;
/* modal: 현재 페이지 위에 떠 있는 팝업/오버레이 이름 (null이면 없음) — menu / detail / date / confirm / done */
/* 새로고침하거나 다시 로그인하면 처음 상태로 돌아가는 값: 대출/예약 현황, '대출가능도서' 토글(기본 꺼짐) */
const LOAN_DEFAULTS=()=>({extCount:0,returned:false,canceled:false,avail:false});
const DEFAULTS=()=>({screen:PAGE,room:7,modal:null,dd:false,cal:[true,true],day:1,type:0,cat:0,tab:0,scope:0,pick:[1,1],picked:null,saveId:false,st:0,user:DEFAULT_ID,...LOAN_DEFAULTS()});
const S=DEFAULTS();
const hist=[];

/* 페이지가 바뀌어도 상태(선택한 방, 날짜, 뒤로가기 기록)가 이어지도록 저장합니다 */
function save(){const j=JSON.stringify({S,hist});
  try{sessionStorage.setItem('uiyu',j)}catch(e){}
  try{window.name='uiyu:'+j}catch(e){}}
function load(){try{
  const j=sessionStorage.getItem('uiyu')||(window.name.startsWith('uiyu:')?window.name.slice(5):null);
  if(j){const d=JSON.parse(j);Object.assign(S,d.S);hist.length=0;hist.push(...d.hist)}
}catch(e){}S.screen=PAGE}
load();
if(performance.getEntriesByType('navigation')[0]?.type==='reload')Object.assign(S,LOAN_DEFAULTS());

/* 메뉴가 열려 있으면 현재 페이지(팝업 없는 상태)를 먼저 그린 뒤, 그 위에 메뉴 오버레이를 씌웁니다 (menu.js) */
function draw(){
  if(S.modal==='menu'&&typeof menu==='function'){
    let base;S.modal=null;
    try{base=SCREENS[S.screen]()}finally{S.modal='menu'}
    return menu(base);
  }
  return SCREENS[S.screen]();
}
const isMobile=()=>matchMedia('(max-width:600px)').matches;
let drawnMobile;
function render(){
  const defs=`<defs><filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1" stdDeviation="3" flood-opacity=".45"/></filter><clipPath id="screen"><rect x="160" y="368" width="764" height="1508"/></clipPath></defs>`;
  /* 다시 그려도 입력하던 글자는 남도록 보관했다가 되돌립니다 */
  const typed={};svg.querySelectorAll('input').forEach(i=>typed[i.getAttribute('aria-label')]=i.value);
  let body=draw();
  const mobile=drawnMobile=isMobile();
  svg.setAttribute('viewBox',mobile?'162 370 760 1504':'117 270 840 1730');
  svg.innerHTML=defs+`<g clip-path="url(#screen)">${body}</g>`+(mobile?'':`<g style="pointer-events:none">${I('frame')}</g>`+hit('navBack',700,1875,120,85,'뒤로')+hit('navHome',480,1875,120,85,'홈'));
  svg.querySelectorAll('input').forEach(i=>{const v=typed[i.getAttribute('aria-label')];if(v)i.value=v});
  save();
}
function show(name,push=true){
  if(push&&name!==S.screen)hist.push(S.screen);
  S.screen=name;S.modal=null;save();
  if(name!==PAGE)location.href=name+'.html';else render();
}
const back=()=>{const p=hist.pop();p?show(p,false):show('home',false)};
/* 팝업/오버레이 닫기 (메뉴는 슬라이드로 닫힘) */
const closeModal=()=>{if(S.modal==='menu')return closeMenu();S.modal=null;render()};
/* 로그인: 아이디·비밀번호가 계정과 일치하면 그 사용자, 그 밖의 입력(공백 포함)은 모두 기본 사용자 */
function login(){
  const [id,pw]=[...svg.querySelectorAll('input')].map(i=>i.value.trim());
  S.user=USERS[id]?.pw===pw?id:DEFAULT_ID;
  Object.assign(S,LOAN_DEFAULTS());
  hist.length=0;show('home',false);
}
function act(a){
  const [k,v,w]=a.split(':');
  if(k==='login'){login()}
  else if(k==='noop'){}                                       /* 누를 수는 있지만 아직 동작이 없는 버튼 */
  else if(k==='home'){hist.length=0;show('home',false)}       /* 상단 로고 */
  else if(k==='logout'){hist.length=0;show('login',false)}
  else if(k==='menu'){S.modal='menu';menuIn=true;render()}   /* 어느 페이지 헤더에서든 오버레이로 열림 */
  else if(k==='closeMenu')closeMenu();                        /* 슬라이드로 닫기 (menu.js) */
  else if(k==='close')closeModal();                           /* 팝업 닫기 */
  else if(k==='back')back();
  else if(k==='navBack'){if(S.modal)closeModal();else if(S.screen!=='login')back()}
  else if(k==='navHome'){if(S.screen!=='login'){hist.length=0;show('home',false)}}
  else if(k==='search'){S.dd=false;show('search')}
  else if(k==='status'){S.st=0;S.dd=false;show('status')}      /* 예약/대출 현황 */
  else if(k==='settings'){S.set=0;show('settings')}            /* 설정 (메뉴 > 설정) */
  else if(k==='me')show('me');                                /* 내 정보 (메뉴 > 내 정보) */
  else if(k==='viewer')show('viewer');                       /* 이북 뷰어 (search.js 바로열람 / status.js 뷰어열기) */
  else if(k==='v'){viewerAct(v);render()}                      /* 뷰어 쪽 넘기기 / 화살표 토글 (viewer.js) */
  else if(k==='dlg'){S.modal=v;render()}                      /* 확인/완료 팝업 열기 (status.js) */
  else if(k==='do'){                                          /* 팝업에서 '네'를 누른 경우: 연기 / 반납 / 예약취소 */
    if(v==='ext')S.extCount++;
    else if(v==='ret')S.returned=true;
    else if(v==='cancel')S.canceled=true;
    S.modal=v+'Done';render()}
  else if(k==='room'){S.room=null;show('room')}
  else if(k==='detail'){S.cal=[false,false];S.modal='detail';render()}
  else if(k==='date'){S.modal='date';render()}
  else if(k==='sel'){S.room=+v;S.modal='confirm';render()}    /* 지연 없이 바로 예약확인 팝업 */
  else if(k==='yes'){S.modal='done';render()}
  else if(k==='chk'){S.saveId=!S.saveId;const g=svg.querySelector('[data-go="chk"]');if(g){g.innerHTML=chkInner();g.setAttribute('aria-checked',S.saveId)}save()}  /* 입력값이 지워지지 않게 이 부분만 다시 그림 */
  else{
    if(k==='dd')S.dd=!S.dd;
    else if(k==='scope'){S.scope=+v;S.dd=false}               /* 검색 범위 선택 */
    else if(k==='tab')S.tab=+v;
    else if(k==='st')S.st=+v;
    else if(k==='set')S.set=+v;
    else if(k==='type')S.type=+v;
    else if(k==='cat')S.cat=+v;
    else if(k==='day')S.day=+v;
    else if(k==='avail')S.avail=!S.avail;
    else if(k==='cal'){const o=!S.cal[v];S.cal=[false,false];S.cal[v]=o}
    else if(k==='pick'){S.pick[v]=+w;(S.picked=S.picked||[])[v]=true;S.cal[v]=false}
    render();
  }
}
svg.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)act(g.dataset.go)});
svg.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.tagName==='INPUT'&&S.screen==='login')return act('login');
  const g=e.target.closest('[data-go]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();act(g.dataset.go)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&S.modal)closeModal()});
/* 모바일/PC 배치가 바뀔 때만 다시 그림 (모바일 키보드가 열려도 입력창이 유지되도록) */
addEventListener('resize',()=>{if(isMobile()!==drawnMobile)render()});
/* 브라우저 뒤로가기로 이전 화면이 그대로 복원되면 최신 상태로 다시 그립니다 */
addEventListener('pageshow',e=>{if(e.persisted){load();S.modal=null;render()}});
/* 터치 기기(iOS)에서도 누르는 동안의 색(:active)이 보이게 합니다 */
addEventListener('touchstart',()=>{},{passive:true});
render();
