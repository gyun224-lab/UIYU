/* 공통 그리기 도우미 (SVG 문자열 생성) — 모든 페이지가 먼저 불러옵니다 */
const NAVY='#1b2c6a', svg=document.getElementById('app');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const R=(x,y,w,h,f,r=0,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${ex}/>`;
/* text: x, baseline, string, size, width, options */
function T(x,y,s,size,w,o={}){
  const {f='S',wt=400,c='#000',a='start',b=f==='B'?.55:0}=o;
  return `<text x="${x}" y="${y}" font-family="f${f}, serif" font-size="${size}" font-weight="${wt}" fill="${c}" ${b?`stroke="${c}" stroke-width="${b}"`:''} text-anchor="${a}" ${w?`textLength="${w}" lengthAdjust="spacingAndGlyphs"`:''} xml:space="preserve">${esc(s)}</text>`;
}

/* 로그인 계정 (키 = 학번 = 아이디). photo: 증명사진 파일 assets/images/<이름>.png */
const USERS={
  '0120114':{pw:'0120114!',name:'선우 윤',birth:'00/00/00',dept:'전기과',photo:'SunwooYun'},
  '0120122':{pw:'0120122!',name:'정 민형',birth:'00/00/00',dept:'전기과',photo:'Minhyeong'}
};
const DEFAULT_ID='0120114';
/* 현재 로그인한 사용자 (S는 app.js에서 선언 — 화면을 그릴 때 호출됩니다) */
const user=()=>{const id=USERS[S.user]?S.user:DEFAULT_ID;return {id,...USERS[id]}};

/* 이미지 위치/크기: [x, y, 너비, 높이] — 파일은 assets/images/<이름>.png */
const IMG={"frame": [0, 0, 1074, 2340], "logo": [205, 392, 310, 70], "i_search": [160, 1217, 174, 123],"i_room": [528, 1214, 173, 119], "i_loan": [160, 1410, 179, 119], "i_me": [537, 1410, 168, 121], "i_set": [157, 1605, 169, 120], "emblem": [394, 649, 288, 254], "school": [366, 898, 362, 122], "book": [188, 1009, 185, 276], "branch": [370, 370, 552, 220], "rose": [162, 1630, 318, 244]};
/* 출입증 바코드 막대: [x, 너비] */
const BARS=[[276, 9], [291, 6], [309, 14], [334, 11], [358, 4], [374, 10], [390, 11], [413, 4], [431, 9], [444, 10], [462, 5], [485, 6], [505, 9], [526, 6], [544, 12], [561, 5], [578, 4], [596, 9], [617, 10], [634, 12], [657, 6], [674, 11], [692, 5], [705, 13], [731, 8], [758, 13], [779, 5], [789, 9]];
const I=k=>{const [x,y,w,h]=IMG[k];return `<image href="assets/images/${k}.png" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`};
const P=(d,c,w,cap='butt')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="${cap==='round'?'round':'miter'}"/>`;
const go=(act,inner,label)=>`<g data-go="${act}" tabindex="0" role="button" ${label?`aria-label="${label}"`:''}>${inner}</g>`;
const hit=(act,x,y,w,h,label)=>go(act,R(x,y,w,h,'transparent'),label);
const mag=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#8c8c8c" stroke-width="2"/>`+P(`M${x+r*.72} ${y+r*.72}l${r*.65} ${r*.65}`,'#8c8c8c',2);

/* 상단 로고를 누르면 메인 화면으로 이동 */
const header=(bg=NAVY)=>R(160,368,764,113,bg)+I('logo')+hit('home',...IMG.logo,'메인 화면')+[408,426,444].map(y=>R(823,y-5,49,10,'#fff',5)).join('')+hit('menu',805,390,90,75,'메뉴 열기');
/* 화면 흐림: 어두운 색을 따로 만들지 않고, 화면 전체(로고·메뉴 버튼 포함)에 반투명 검은 사각형을 한 겹 덮습니다.
   - base: 흐려질 화면, op: 검은색 불투명도, act: 흐린 영역을 눌렀을 때 실행할 동작(없으면 아무 일도 안 함)
   - 덮개가 맨 위에서 클릭을 막고, 아래 화면의 Tab 키 이동도 막습니다 */
const overlay=(base,op=.6,act)=>{
  const b=base.replace(/ tabindex="0"/g,'').replace(/<input /g,'<input tabindex="-1" ');
  const r=R(160,368,764,1508,'#000',0,`fill-opacity="${op}"`);
  return b+(act?go(act,r,'닫기'):r);
};
const titleBar=(t,w)=>R(160,481,764,78,'#c9c9c9')+P('M211 500L188 520L211 540','#fff',4,'round')+T(246,535,t,34,w,{f:'M',c:'#fff'})+hit('back',166,485,80,70,'뒤로');

/* 화면 등록소: 각 페이지 파일이 SCREENS.이름 = 함수 로 등록합니다 */
const SCREENS={};
