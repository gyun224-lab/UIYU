/* 메뉴(사이드 메뉴) 오버레이 — 현재 페이지(base)를 반투명 검은 덮개로 흐리게 하고, 오른쪽에서 슬라이드로 나오는 패널을 그립니다.
   헤더의 메뉴 버튼이 있는 모든 페이지(home / search / room)에서 불러옵니다. S.modal==='menu'일 때 app.js의 draw()가 호출합니다. */
let menuIn=false;       /* true면 이번에 그릴 때 열리는 애니메이션 재생 (act('menu')가 켬 — 창 크기 변경 등 재렌더 땐 생략) */
let menuClosing=false;
function menu(base){
  let s=overlay(base,.45,'closeMenu');   /* 흐린 영역을 누르면 메뉴 닫힘 */
  /* 슬라이드 패널 (오른쪽에서 밀려 들어옴) */
  const anim=menuIn?' style="animation:menuIn .3s ease-out"':'';menuIn=false;
  s+=`<g id="menuPanel"${anim}>`;
  s+=R(372.500,368,552,1508,'#fff')+R(372.500,368,552,118,NAVY);
  s+=go('closeMenu',R(385,395,70,65,'transparent')+P('M410 407L434 428L410 448','#fff',4,'round'),'닫기');
  s+=T(463,441,`${user().name} 님`,36,154,{c:'#fff'});
  const m=[[589,'내 정보',110,'me'],[648,'모바일 학생증',213],[778,'스터디룸 예약',214,'room'],[837,'대출/예약현황',215,'status'],[897,'E-book',121,'search'],[1027,'도서관 이용안내',247,null,437],[1087,'도서관 소개',178,null,437],[1217,'공지사항',135],[1276,'설정',65,'settings']];
  m.forEach(([y,t,w,a,x=435])=>{const t_=T(x,y,t,36,w,{wt:500});s+=a?go(a,R(x-10,y-42,400,56,'transparent')+t_,t):t_});
  [691.500,942,1131.500].forEach(y=>s+=R(434,y,421,7,'#c6c6c6',3.5));
  s+=go('logout',R(446,1687,412,67,'#949595',9)+T(590,1732,'로그아웃',36,134,{c:'#fff'}),'로그아웃');
  s+=T(450,1802,'UIYU TECHNICAL HIGH SCHOOL',23,398,{f:'M',c:'#999'})+T(529,1830,'Library Media Center',23,239,{f:'M',c:'#999'});
  s+='</g>';
  return s;
}
/* 패널을 오른쪽으로 밀어 넣은 뒤 오버레이를 닫습니다 (현재 페이지로 그대로 돌아감) */
function closeMenu(){
  if(menuClosing)return;
  const fin=()=>{menuClosing=false;if(S.modal==='menu'){S.modal=null;render()}};
  const p=svg.querySelector('#menuPanel');
  if(!p)return fin();
  menuClosing=true;
  p.style.animation='menuOut .25s ease-in forwards';
  setTimeout(fin,250);
}
