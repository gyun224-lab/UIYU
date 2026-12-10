/* 예약/대출 현황 화면 — 대출 / 연체 / 자리확인 탭 + 확인 팝업
   S.st: 현재 탭(0 대출, 1 연체, 2 자리확인) / S.modal: ext·extDone·ret·retDone·cancel·cancelDone (팝업)
   S.extCount: 연기횟수 / S.returned: E-book 반납 여부 / S.canceled: 자리 예약 취소 여부 (새로고침하면 초기화)
   헤더·메뉴·뒤로가기는 common.js / menu.js / app.js 를 그대로 사용합니다. */

/* 탭: [글자 중심x, 이름, 글자너비, 밑줄 x, 밑줄 너비, 터치영역 x, 터치영역 너비] */
const ST_TABS=[[294,'대출',60,256,75,160,247],[525,'연체',59,483,84,407,235],[758,'자리확인',123,686,144,642,282]];

/* 팝업 문구: [1줄, 너비, 2줄, 너비, 확인 시 실행할 동작(없으면 완료 팝업)] */
const ST_DLG={
  ext:['해당 책의 반납을',254,'연기하시겠습니까?',282,'do:ext'],
  extDone:['해당 책의 반납이',253,'7 일 연기되었습니다.',317],
  ret:['해당 E-book을',229,'반납하시겠습니까?',283,'do:ret'],
  retDone:['해당 E-book이',227,'반납되었습니다.',246],
  cancel:['해당 예약을',177,'취소하시겠습니까?',283,'do:cancel'],
  cancelDone:['해당 예약이',175,'취소되었습니다.',246]
};

/* 표 카드 — y: 카드 위, h: 카드 높이, hy: 표 머리 파란 선 y, heads: [[중심x,글자,너비]], cells: [[중심x,글자,너비]] 또는 버튼 [x,너비,글자,동작], seps: 열 구분선 x */
function stCard(y,h,hy,title,tw,heads,cells,seps){
  const ry=hy+51;
  let s=R(185,y,712,h,'#fff')+R(185,y,12,72,NAVY)+R(185,y,72,12,NAVY)+T(217,hy-48,title,40,tw);
  s+=R(185,hy,712,7,NAVY)+R(185.750,hy+7.750,710.500,104.500,'none',0,'stroke="#999" stroke-width="1.500"')+R(185,ry-1,712,1.500,'#999');
  seps.forEach(x=>s+=R(x,hy+18,1.500,23,'#bbb'));
  heads.forEach(([cx,t,w])=>s+=T(cx,hy+37,t,22,w,{a:'middle'}));
  cells.forEach(c=>{
    if(c.length===4){const [x,w,t,a]=c;
      s+=go(a,R(x,ry+17,w,29,NAVY,7)+T(x+w/2,ry+39,t,22,82,{a:'middle',c:'#fff'}),t);}
    else{const [cx,t,w]=c;s+=T(cx,ry+39,t,23,w,{a:'middle'});}
  });
  return s;
}

/* 아래쪽 이전/다음 버튼 — 평소에는 흰색, 누르는 동안에만 남색 (색은 style.css의 .press) */
function stPager(y){
  const r=8,b='stroke="#999" stroke-width="1.500"';
  const btn=(label,box,arrow)=>`<g class="press" data-go="noop" tabindex="0" role="button" aria-label="${label}">`
    +`<path class="bg" d="${box}" fill="#fff" ${b}/>`
    +`<path class="ar" d="${arrow}" fill="none" stroke="#aaa" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return btn('이전',`M550 ${y}H${498+r}a${r} ${r} 0 0 0 -${r} ${r}V${y+50-r}a${r} ${r} 0 0 0 ${r} ${r}H550Z`,`M531 ${y+14}L519 ${y+25}L531 ${y+36}`)
    +btn('다음',`M550 ${y}H${602-r}a${r} ${r} 0 0 1 ${r} ${r}V${y+50-r}a${r} ${r} 0 0 1 -${r} ${r}H550Z`,`M570 ${y+14}L582 ${y+25}L570 ${y+36}`);
}

const ST_SEP=[254,481,619,758];

/* 탭별 내용 */
const stLoan=()=>
  stCard(688,415,797,'대출정보',155,
    [[220,'번호',40],[364,'서지정보',82],[550,'대출상태',81],[693,'연기신청',82],[826,'연기횟수',82]],
    [[218,'1',0],[365,'데미안',61],[551,'대출중',59],[644,94,'신청하기','dlg:ext'],[832,String(S.extCount),0]],ST_SEP)
  +stPager(1127)
  +stCard(1323,414,1437,'E−book 대출정보',327,
    [[220,'번호',40],[364,'서지정보',82],[550,'대출상태',81],[686,'책 읽기',67],[833,'반납',40]],
    S.returned?[]:[[218,'1',0],[365,'데미안',61],[551,'대출중',59],[638,94,'뷰어열기','viewer'],[786,94,'반납하기','dlg:ret']],ST_SEP)
  +stPager(1762);

const stOverdue=()=>
  stCard(688,1049,797,'연체정보',155,
    [[220,'번호',40],[364,'서지정보',82],[551,'대출일자',82],[695,'반납일자',82],[826,'연체일자',82]],
    [[218,'1',0],[365,'데미안',61],[551,'00/00/00',94],[695,'00/00/00',94],[832,'0',0]],ST_SEP)
  +stPager(1762);

const stSeat=()=>
  stCard(688,1049,797,'자리확인',155,
    [[234,'방 번호',70],[380,'예약시간',82],[550,'예약일자',82],[693,'예약상태',82],[826,'예약취소',82]],
    S.canceled?[]:[[232,'0',0],[379,'00:00~00:00',134],[552,'00/00',60],[695,'입실중',59],[782,93,'예약취소','dlg:cancel']],[282,481,619,758])
  +stPager(1762);

function stBase(){
  const on=S.st||0;
  let s=R(160,481,764,1395,'#eeefef')+titleBar('예약/대출 현황',219);
  s+=R(160,559,764,65,'#fff')+R(160,624,764,1.500,'#d0d0d0');
  ST_TABS.forEach(([cx,t,w,ux,uw,hx,hw],i)=>{
    s+=go('st:'+i,R(hx,559,hw,65,'transparent')+T(cx,607,t,34,w,{a:'middle'})+(on===i?R(ux,615,uw,3.500,NAVY):''),t);
  });
  return s+[stLoan,stOverdue,stSeat][on]();
}

/* 확인/완료 팝업 — confirm.js의 popup과 같은 모양 */
function stDialog(key){
  const [l1,w1,l2,w2,yes]=ST_DLG[key],done=!yes;
  const [lt,lw,lx,rt,rw,rx]=done?['확인',65,392,'닫기',64,701]:['아니요',101,388,'네',30,696];
  let s=R(237,1022,614,294,'#fff')+R(237,1229,614,6,'#a0a1a0')+R(541,1234,5,82,'#c9c9c9')+R(546,1234,305,82,NAVY);
  s+=T(542,1118,l1,37,w1,{a:'middle',wt:500})+T(542,1178,l2,37,w2,{a:'middle',wt:500});
  s+=go('close',R(237,1235,304,81,'transparent')+T(lx,1289,lt,37,lw,{a:'middle',wt:500}),lt);
  s+=go(done?'close':yes,R(546,1234,305,82,'transparent')+T(rx,1289,rt,37,rw,{a:'middle',wt:500,c:'#fff'}),rt);
  return s;
}

/* 팝업이 열려 있으면 화면 전체를 흐리게 덮고 그 위에 그립니다 */
const stView=()=>R(160,368,764,113,NAVY)+stBase()+header();
const status=()=>ST_DLG[S.modal]?overlay(stView())+stDialog(S.modal):stView();
SCREENS.status=status;
