/* 설정 화면 — 왼쪽 탭(이용안내 / 이용자안내 / E-book / 공지사항 / 도서정보) + 오른쪽 메뉴 목록
   S.set: 선택된 탭 (app.js의 'set:번호' 동작) / 항목의 세 번째 값은 이동할 화면(없으면 눌러도 동작 없음) */
const SET_TABS=[
  ['이용안내',132,[['도서관안내'],['대출/반납안내'],['스터디룸이용안내'],['스터디룸예약','room']]],
  ['이용자안내',165,[['내정보','me'],['대출예약현황','status'],['비밀번호변경']]],
  ['E-book',130,[['이북뷰어환경설정'],['TTS음성설정']]],
  ['공지사항',132,[['학교공식홈페이지'],['학과별안내']]],
  ['도서정보',132,[['희망도서신청']]]
];
const SET_TOPS=[562,678,792,906,1020];

function settings(){
  const on=S.set||0;
  let s=R(160,481,764,1395,'#fff')+titleBar('설정',62);
  s+=R(164,1133,175,735,'#c6c6c6');
  SET_TABS.forEach(([t,w],i)=>{
    const y=SET_TOPS[i];
    s+=go('set:'+i,R(164,y,175,109,on===i?NAVY:'#c6c6c6')+T(252,y+70,t,36,w,{a:'middle',c:'#fff'}),t);
  });
  SET_TABS[on][2].forEach(([t,a],i)=>{
    const y=675+i*104.5, txt=T(405,y-36,t,38,0);
    s+=go(a||'noop',R(397,y-104,468,104,'transparent')+txt,t)+R(397,y,468,3,'#c9c9c9');
  });
  s+=T(455,1802,'UIYU TECHNICAL HIGH SCHOOL',23,388,{f:'M',c:'#aaa'})+T(529,1830,'Library Media Center',23,240,{f:'M',c:'#aaa'});
  return s+header();
}
SCREENS.settings=settings;
