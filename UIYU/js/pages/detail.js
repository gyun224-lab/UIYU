/* 상세검색 팝업 — 도서검색 화면 위에 그립니다 (search.js 필요, S.modal==='detail'일 때 search()가 호출) */
function calSmall(x0,i){
  const dx=x0-269;let s=R(269.500+dx,1201,214,210,'#fff',0,'stroke="#999"');
  s+=P(`M${291+dx} 1212l-8 8l8 8M${462+dx} 1212l8 8l-8 8`,'#555',2)+R(299+dx,1208,73,25,NAVY,4)+T(302+dx,1228,'0000',22,52,{c:'#fff',wt:300})+P(`M${357+dx} 1218l5 5l5-5`,'#fff',2)+T(396+dx,1228,'00월',22,47);
  '일월화수목금토'.split('').forEach((d,k)=>s+=T(295+dx+k*26.7,1253,d,17,0,{a:'middle',c:k?'#000':'#e60012'}));
  for(let n=0;n<35;n++){const c=n%7,r=(n/7)|0,x=284+dx+c*26.7,y=1260+r*29.2,d=n===0?30:n>31?n-31:n,off=n===0||n>31,sel=!off&&d===S.pick[i];
    const g=R(x,y,22,22,sel?NAVY:off?'#c6c7c7':'#fff',0,`stroke="${sel?NAVY:off?'#c6c7c7':'#999'}"`)+T(x+11,y+17.500,d,17,0,{a:'middle',c:sel||off?'#fff':'#000',wt:300});
    s+=off?g:go(`pick:${i}:${d}`,g,d+'일');}
  return s;
}
function detail(){
  let s=overlay(searchView());   /* 로고·메뉴 버튼까지 포함해 화면 전체를 흐리게, 클릭 차단 */
  s+=R(226.500,704,631,938,'#fff',0,'stroke="#222"')+R(226,704,632,69,NAVY);
  s+=T(260,749,'상세검색',27,106,{f:'M',c:'#fff'})+go('close',R(790,712,55,55,'transparent')+P('M805 727l25 25M830 727l-25 25','#fff',4,'round'),'닫기');
  s+=R(270,818,547,89,'#fff',12,'stroke="#999" stroke-width="1.500"')+`<foreignObject x="308" y="838" width="420" height="50"><input xmlns="http://www.w3.org/1999/xhtml" placeholder="검색어를 입력하세요." aria-label="상세 검색어" style="font-family:fM;font-size:26px"/></foreignObject>`+mag(770,861,13);
  s+=T(255,968,'자료유형',28,105,{f:'M',c:'#555'});
  [[270,78,'전체',52],[369,78,'도서',50],[468,107,'비도서',78],[596,131,'E-book',104]].forEach(([x,w,t,tw],i)=>{const on=S.type===i;
    s+=go('type:'+i,R(x,993,w,45,on?NAVY:'#fff',7,`stroke="${on?NAVY:'#999'}" stroke-width="1.300"`)+T(x+w/2,1025,t,28,tw,{f:'M',a:'middle',c:on?'#fff':'#000'}),t)});
  s+=T(255,1124,'기간',28,52,{f:'M',c:'#555'});
  [[267,288,0],[541,562,1]].forEach(([x,tx,i])=>{const v=`0000년 00월 ${S.picked&&S.picked[i]?String(S.pick[i]).padStart(2,'0'):'00'}일`;
    s+=go('cal:'+i,R(x,1148,222,46,'#fff',8,'stroke="#999" stroke-width="1.300"')+T(tx,1179,v,22,181,{f:'M',c:'#999'}),'날짜 선택')});
  s+=T(501,1181,'~',38,28,{wt:500});
  s+=T(255,1283,'주제',28,52,{f:'M',c:'#555'});
  [[263,1310,78,'전체'],[367,1310,78,'총류'],[468,1310,78,'철학'],[263,1383,132,'사회과학'],[421,1383,78,'종교'],[512,1383,132,'자연과학'],[656,1383,132,'공업과학'],[263,1456,79,'예술'],[366,1456,79,'문학'],[469,1456,79,'역사'],[572,1456,79,'기타']].forEach(([x,y,w,t],i)=>{const on=S.cat===i;
    s+=go('cat:'+i,R(x,y,w,46,on?NAVY:'#fff',8,`stroke="${on?NAVY:'#999'}" stroke-width="1.300"`)+T(x+w/2,y+32,t,28,0,{f:'M',a:'middle',c:on?'#fff':'#000'}),t)});
  if(S.cal[0])s+=calSmall(269,0);if(S.cal[1])s+=calSmall(545,1);
  return s;
}
