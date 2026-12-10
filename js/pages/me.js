/* 내 정보 화면 (메뉴 > 내 정보) — 이미지는 assets/images/<이름>.png, 위치/크기: [x, y, 너비, 높이] */
const ME_IMG={
  rose:[129,713,230,176],            /* 붉은 꽃 (왼쪽, 남색 영역 아래 끝에 맞춤) */
  photo:[370,671,337,390],           /* 증명사진 — 비율 유지하며 칸을 꽉 채우고 넘치는 부분은 잘라냄 (파일명은 common.js의 USERS) */
  watermark:[75,1144,680,621],       /* 하단 큰 로고 (연한 보라색) — 아직 에셋 없음 */
  seal:[764,1722,87,87]              /* 학교장 도장 — 아직 에셋 없음 */
};
/* 증명사진 안의 그림: zoom 확대율, dy 위로 올리는 양 — 모든 사용자 공통 */
const ME_FIT={zoom:1.18,dy:8};
const mi=(k,ex='')=>{const [x,y,w,h]=ME_IMG[k];return `<image href="assets/images/${k}.png" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${ex}/>`};

/* 항목: [글자 기준선 y, 라벨, 값, 값 너비] — 2글자 라벨은 양 끝으로 벌려 배치 */
const meRows=u=>[[1230,'성명',u.name,157],[1334,'생년월일',u.birth,217],[1439,'학번',u.id,208],[1544,'학과',u.dept,139]];

function me(){
  const u=user();
  let s=R(160,481,764,1395,'#fff')+R(160,559,764,330,NAVY);

  /* 1. 가지: 남색 영역 밖은 잘라냄 */
  s+=`<clipPath id="meBand"><rect x="160" y="559" width="764" height="330"/></clipPath>`
    +`<g clip-path="url(#meBand)"><image href="assets/images/branch.png" width="552" height="220" transform="translate(774 637) rotate(30) scale(.9) translate(-276 -110)"/></g>`;
  s+=mi('rose');

  /* 2. 사진: 칸은 그대로, 안의 그림만 확대 */
  const [px,py,pw,ph]=ME_IMG.photo;
  const z=ME_FIT.zoom, w=pw*z, h=ph*z;
  s+=`<clipPath id="mePhoto"><rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="12"/></clipPath>`
    +R(px,py,pw,ph,'#6f93b3',12)
    +`<image href="assets/images/${u.photo}.png" x="${px-(w-pw)/2}" y="${py-ME_FIT.dy}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#mePhoto)"/>`;

  /* 4. 워터마크: 엠블럼을 #E2DFE7로 칠해서 재사용 */
  s+=`<filter id="wmColor" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .886  0 0 0 0 .875  0 0 0 0 .906  0 0 0 1 0"/></filter>`
    +`<image href="assets/images/emblem.png" x="-28" y="1051" width="886" height="807" preserveAspectRatio="none" filter="url(#wmColor)"/>`;

  meRows(u).forEach(([y,l,v,w])=>{
    s+=l.length===2?T(268,y,l[0],50,0)+T(414,y,l[1],50,0):T(268,y,l,50,190);
    s+=R(486,y-44,3,46,'#000')+T(583,y,v,52,w);
  });

  /* 3. 도장을 먼저 그려야 글자 뒤에 놓임 */
  s+=mi('seal')+T(243,1793,'의유공업고등학교장',64,557);
  return s+titleBar('내 정보',109)+header();
}
SCREENS.me=me;
