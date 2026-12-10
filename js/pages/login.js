/* 로그인 화면 */
/* 아이디 저장 체크박스 (상자 + 글자 + 누르는 영역) — 누를 때 이 부분만 다시 그립니다 */
const chkInner=()=>R(254,1268,184,42,'transparent')
  +R(262,1277,26,26,S.saveId?'#008dd7':'#fff',5,'stroke="#fff" stroke-width="1.500"')
  +(S.saveId?P('M267 1290l6 6l11-13','#fff',3,'round'):'')
  +T(298,1300,'아이디 저장',23,118,{c:'#fff',wt:500});
function loginView(){
  let s=R(160,368,764,1508,NAVY)+I('branch')+I('rose')+I('emblem')+I('school');
  s+=R(262,1063,556,89,'#fff',44.500)+R(262,1174,556,89,'#fff',44.500);
  const inp=(y,type,ph,id)=>`<foreignObject x="290" y="${y}" width="500" height="85"><input xmlns="http://www.w3.org/1999/xhtml" type="${type}" placeholder="${ph}" aria-label="${ph}" autocomplete="off" style="font-size:52px;text-align:center;color:#222;padding-bottom:4px"/></foreignObject>`;
  s+=inp(1065,'text','아이디')+inp(1176,'password','비밀번호');
  s+=`<g data-go="chk" tabindex="0" role="checkbox" aria-checked="${!!S.saveId}" aria-label="아이디 저장" style="cursor:pointer">${chkInner()}</g>`;
  s+=T(582,1300,'아이디/비밀번호 찾기',23,213,{c:'#fff',wt:500});
  s+=go('login',R(262,1428,556,90,'#008dd7',45)+T(465,1492,'로그인',51,148,{c:'#fff',wt:500}),'로그인');
  s+=T(348,1819,'UIYU TECHNICAL HIGH SCHOOL',23,398,{f:'M',c:'#fff'})+T(427,1847,'Library Media Center',23,240,{f:'M',c:'#fff'});
  return s;
}
SCREENS.login=loginView;
