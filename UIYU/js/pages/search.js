/* 도서 검색 화면 (searchView는 상세검색 팝업의 배경으로도 재사용) */
/* 검색 범위: [이름, 목록 글자 y, 글자 너비] */
const SCOPES=[['전체',739,52],['서명',773,52],['저자',808,52],['출판사',843,80]];
function searchBase(){
  const n=NAVY, ebook=S.tab===4||S.avail;      /* E-book 탭 또는 '대출가능도서' 켜짐: E-book 버전만 위쪽 자리에 표시 */
  let s=R(160,481,764,1395,'#fff')+titleBar('도서 검색',140);
  s+=R(160,708,764,7,'#c9c9c9')+R(201,605,546,89,'#fff',13,'stroke="#999" stroke-width="1.500"');
  const [scope,,sw]=SCOPES[S.scope||0];
  s+=T(255,658,scope,25,sw-1,{f:'M',c:'#444',a:'middle'})+P(S.dd?'M304 659L319 643L334 659':'M304 643L319 659L334 643','#bbb',4,'round');
  s+=`<foreignObject x="350" y="625" width="320" height="50"><input xmlns="http://www.w3.org/1999/xhtml" placeholder="검색어를 입력하세요." aria-label="검색어" style="font-family:fM;font-size:26px"/></foreignObject>`+mag(701,648,13);
  s+=hit('noop',678,623,54,54,'검색');
  s+=hit('dd',210,620,130,60,'검색 범위');
  s+=go('detail',R(756,605,127,89,n,11)+T(774,658,'상세검색',24,91,{f:'M',c:'#fff'}),'상세검색');
  s+=T(181,762,'추천 콘텐츠',26,0,{f:'M'})+T(191,862,ebook?'총 1권':'총 2권',22,0,{f:'M'});
  const tabs=[[196,'소장전체',127],[342,'추천도서',121],[482,'필독도서',123],[624,'시리즈',123],[766,'E-book',123]];
  tabs.forEach(([x,t,w],i)=>{const on=S.tab===i,y=i===4?780:781;
    s+=go('tab:'+i,R(x,y,w,i===4?57:58,on?n:'#fff',0,`stroke="${on?n:'#c9c9c9'}" stroke-width="4"`)+T(x+w/2,818,t,28,i===4?104:i===3?80:105,{f:'M',a:'middle',c:on?'#fff':'#000'}),t)});
  s+=go('avail',R(182,884,163,45,S.avail?n:'#aaa',22.5)+`<circle cx="${S.avail?321.500:205}" cy="906.500" r="19" fill="#fff"/>`+T(S.avail?196:232,913,'대출가능도서',17,102,{f:'M',c:'#fff'}),'대출가능도서');
  s+=R(160,948,764,928,'#dcdddd');
  const btn=(y,t,tx,w,bg=n)=>R(188.500,y,184,48,bg)+T(tx,y+32,t,25,w,{f:'G',wt:700,c:'#fff'});
  /* d: 항목의 세로 위치 */
  const info=d=>T(402,1044+d,'데미안',36,101,{f:'M'})+T(513,1044+d,':1919년 오리지널 초판본 표지디자인',20,336,{f:'M'})
    +T(400,1102+d,'헤르만 헤세 지음',24,183,{f:'M'})+T(400,1132+d,'이순학 Hesse, Hermann | 이순학 옮김.',24,438,{f:'M'})+T(400,1189+d,'미르북컴퍼니: 더스토리',24,254,{f:'M'});
  const paper=I('book')+btn(1305,'대출불가',233,95,'#c9c9c9')+info(0)+T(400,1247,'853 헤54ㄷ',25,129,{f:'M'})+T(400,1276,'2016',25,59,{f:'M'});
  const eb=R(188.500,1433,184,277,n)+T(237,1600,'E',130,82,{f:'M',c:'#fff'})+T(234,1644,'book',36,89,{f:'M',c:'#fff'})+go('viewer',btn(1732,'바로열람',233,95),'바로열람')
    +info(427)+T(400,1703,'2016',25,59,{f:'M'});
  s+=ebook?`<g transform="translate(0 -427)">${eb}</g>`:paper+eb;
  if(S.dd){s+=R(201,702,139,160,'#fff',8,'filter="url(#shadow)"');
    SCOPES.forEach(([t,y,w],i)=>s+=go('scope:'+i,R(205,y-28,130,34,'transparent')+T(220,y,t,27,w,{f:'M'}),t));}
  return s;
}
/* 상세검색(S.modal==='detail')이 열려 있으면 도서검색 위에 팝업으로 그립니다 (detail.js) */
const searchView=()=>R(160,368,764,113,NAVY)+searchBase()+header();
const search=()=>S.modal==='detail'?detail():searchView();
SCREENS.search=search;
