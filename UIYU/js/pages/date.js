/* 일시변경 팝업 — 스터디룸 화면 위에 그립니다 (room.js 필요, S.modal==='date'일 때 room()이 호출) */
function dateModal(){
  let s=dimRoom(true)+R(220,858,631,676,'#fff')+T(247,915,'예약일시변경',32,187,{wt:600});
  s+=go('close',R(778,878,55,55,'transparent')+P('M790 889l31 31M821 889l-31 31','#606060',4,'round'),'닫기');
  s+=P('M280 979l-19 16l19 17M790 979l19 16l-19 17','#606060',4,'round')+R(322,970,153,53,NAVY,7)+T(328,1012,'0000',48,108,{c:'#fff',wt:300})+P('M443 995l10 10l10-10','#fff',3)+T(647,1011,'00월',43,96);
  '일월화수목금토'.split('').forEach((d,k)=>s+=T(366+k*56.2,1065,d,34,0,{a:'middle',c:k?'#000':'#e60012'}));
  for(let n=0;n<35;n++){const c=n%7,r=(n/7)|0,x=343+c*56,y=[1078,1139,1200,1261,1322][r],d=n===0?30:n>31?n-31:n,off=n>31||c===0||c===6,sel=!off&&d===S.day;
    const g=R(x,y,47,47,sel?NAVY:off?'#c6c7c7':'#fff',0,`stroke="${sel?NAVY:off?'#c6c7c7':'#888'}" stroke-width="1.200"`)+T(x+23.5,y+38,d,37,0,{a:'middle',c:sel||off?'#fff':'#000',wt:300});
    s+=off?g:go('day:'+d,g,d+'일');}
  [[266,298,150,'입실시간입력',0],[574,615,150,'퇴실시간입력',1]].forEach(([x,tx,tw,t])=>{s+=R(x,1392,220,53,'#fff',7,'stroke="#888" stroke-width="1.800"')+`<foreignObject x="${x+5}" y="1395" width="210" height="47"><input xmlns="http://www.w3.org/1999/xhtml" placeholder="${t}" aria-label="${t}" onfocus="this.type='time'" onblur="if(!this.value)this.type='text'" style="font-size:25px;text-align:center"/></foreignObject>`});
  s+=T(530,1427,'~',30,22,{a:'middle',wt:500});
  s+=go('close',R(442,1462,170,51,NAVY,7)+T(527,1496,'확인',30,52,{a:'middle',c:'#fff',wt:500}),'확인');
  return s;
}
