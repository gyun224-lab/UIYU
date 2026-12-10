/* 이북 뷰어 — 샘플 3쪽(책 설명 / 타이틀 / 목차)을 하드코딩했습니다. 파일 읽기는 구현하지 않았습니다.
   S.vp: 현재 쪽 / S.va: 양옆 가이드(어두운 사각형+화살표) 표시 여부
   터치: 왼쪽 = 이전 쪽, 오른쪽 = 다음 쪽, 가운데 = 가이드 숨김/표시 */
let vInit=false, vToast=false;

const VIEWER_PAGES=[
  () => T(196,795,'데미안',62,196)
    +['지은이 헤르만 헤세','옮긴이 □□□','펴낸이 □□□','','펴낸곳 □□□□□','출판사등록 신고번호 제 0000-0000000호','주소 서울시 양장구 서가대로 123, 1층 104호','대표전화 (000) 0000-0000','이메일 nnnn@nnnn.nnn','','ISBN 000-00-000000-0-0 00000']
      .map((l,i)=>l?T(190,1258+i*38.7,l,32,0):'').join(''),
  () => T(550,765,'데미안',62,196,{a:'middle'}),
  () => T(862,765,'차례',62,120,{a:'end'})
    +['머리말','두 개의 세계','카인','도둑','베아트리체','새는 알을 깨고 나온다','야곱의 싸움','에바부인','종말의 시작','작품 해설']
      .map((t,i)=>T(342,1146+i*38.5,t,32,0)+T(868,1146+i*38.5,'000',32,0,{a:'end'})).join('')
];

function viewer(){
  if(!vInit){                      /* 열릴 때 한 번: 첫 쪽, 가이드 표시, 1초 안내 문구 */
    vInit=true;S.vp=0;S.va=true;vToast=true;
    setTimeout(()=>{vToast=false;render()},1000);
  }
  let s=R(160,368,764,1508,'#fff')+VIEWER_PAGES[S.vp]();
  s+=hit('v:prev',160,368,154,1508,'이전 쪽')+hit('v:toggle',314,368,455,1508,'가이드 전환')+hit('v:next',769,368,155,1508,'다음 쪽');
  if(S.va){
    s+=R(160,368,154,1508,'#000',0,'fill-opacity=".62" pointer-events="none"')+R(769,368,155,1508,'#000',0,'fill-opacity=".62" pointer-events="none"');
    s+=`<g pointer-events="none">`+P('M258 1075L208 1119L258 1163','#c8c8c8',9,'round')+P('M826 1075L876 1119L826 1163','#c8c8c8',9,'round')+'</g>';
  }
  if(vToast)s+=`<g style="animation:vToast 1s forwards;pointer-events:none">`+R(363,1073,349,105,'#939493',14)
    +T(537,1118,'화면을 닫으시려면',31,276,{a:'middle',c:'#fff'})+T(537,1158,'뒤로가기를 누르세요.',31,320,{a:'middle',c:'#fff'})+'</g>';
  return s;
}

/* app.js의 act()에서 'v:prev' / 'v:next' / 'v:toggle'로 호출 */
function viewerAct(v){
  if(v==='prev')S.vp=Math.max(0,S.vp-1);
  else if(v==='next')S.vp=Math.min(VIEWER_PAGES.length-1,S.vp+1);
  else S.va=!S.va;
}
SCREENS.viewer=viewer;
