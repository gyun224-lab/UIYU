/* 예약 확인 팝업 (popup은 예약확정에서도 재사용) — 스터디룸 화면 위에 그립니다 (room.js 필요, S.modal==='confirm'일 때 room()이 호출) */
function popup(done){
  const n=S.room, w=String(n).length*18;
  let s=dimRoom()+R(237,1022,614,294,'#fff')+R(237,1229,614,6,'#a0a1a0')+R(541,1234,5,82,'#c9c9c9')+R(546,1234,305,82,NAVY);
  if(!done){s+=T(542,1118,`${n} 번 스터디룸을`,37,224+w,{a:'middle',wt:500})+T(542,1178,'예약하시겠습니까?',37,284,{a:'middle',wt:500});}
  else{s+=T(542,1118,`${n} 번 스터디룸 예약이`,37,303+w,{a:'middle',wt:500})+T(542,1178,'완료되었습니다.',37,245,{a:'middle',wt:500});}
  s+=go('close',R(237,1235,304,81,'transparent')+T(done?395:388,1289,done?'닫기':'아니요',37,done?64:101,{a:'middle',wt:500}));
  s+=go(done?'close':'yes',R(546,1234,305,82,'transparent')+T(done?701:696,1289,done?'확인':'네',37,done?66:0,{a:'middle',wt:500,c:'#fff'}));
  return s;
}
