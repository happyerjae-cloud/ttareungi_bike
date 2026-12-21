const pages={brand:'브랜드 스토리',stations:'대여소 찾기',course:'라이딩 코스',guide:'이용 방법',pass:'이용권 안내',help:'자주 묻는 질문'};
const nav=document.querySelector('#nav'),viewHome=document.querySelector('#view-home'),page=document.querySelector('#view-page'),viewBrand=document.querySelector('#view-brand'),menu=document.querySelector('#menu');

/* GNB 로그인 (시안용: 실제 인증 없음, 새로고침하면 초기화) */
let userId='';
let loggedIn=false;
const userIcon=d=>`<svg class="ui" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const ICON_ME='M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 4-6 8-6s8 2 8 6';
const ICON_IN='M14 4h5v16h-5M4 12h11M11 8l4 4-4 4';
const ICON_OUT='M10 4H5v16h5M9 12h11M16 8l4 4-4 4';
function drawLogin(){
  document.querySelectorAll('.login').forEach(b=>{b.innerHTML=userIcon(loggedIn?ICON_OUT:ICON_IN)+(loggedIn?'로그아웃':'로그인');b.setAttribute('aria-label',loggedIn?'로그아웃':'로그인 (시안용)')});
  document.querySelectorAll('.um-name').forEach(p=>{p.hidden=!loggedIn;p.innerHTML=`<b>${userId}</b>님`});
  document.querySelectorAll('.my-link').forEach(a=>{a.hidden=!loggedIn;a.innerHTML=a.classList.contains('um')?`${userIcon(ICON_ME)}마이페이지`:`<b>${userId}</b>님 <span>마이페이지</span>`;
    const on=location.hash==='#mypage';a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
}
document.addEventListener('click',e=>{
  if(!e.target.closest('.login,.login-cta'))return;
  if(!loggedIn){ // 로그인 화면으로
    nav.className='';menu.setAttribute('aria-expanded',false);
    location.hash='#login';
    return;
  }
  loggedIn=false;userId='';
  drawLogin();
  if(location.hash==='#mypage')render(); // 마이페이지 내용도 함께 갱신
});
function signIn(id){
  loggedIn=true;userId=id;
  location.hash='#mypage';
}
/* 03 모바일 메뉴 */
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));

const shapes=[
'<rect x="44" y="6" width="66" height="106" rx="13" fill="white"/><path d="M70 16h14M71 102h12"/><g transform="rotate(-13 100 64)"><rect x="58" y="39" width="92" height="54" rx="8" fill="#ffd65a"/><path d="M124 40v53" stroke-dasharray="4 6"/><path d="m76 65 10 10 19-20"/></g>',
'<path d="M14 41 62 23l47 17 38-16v66l-38 16-47-17-48 17Z" fill="white"/><path d="M62 24v65m47-48v64M18 74l44-18 46 20 36-18" stroke="#79c9f5"/><path d="M86 83Q28 15 86 8q58 7 0 75Z" fill="#00b85c"/><circle cx="86" cy="35" r="11" fill="white"/>',
'<rect x="44" y="5" width="72" height="110" rx="12" fill="white"/><path d="M71 15h18M76 106h8"/><path d="M58 31h15v15H58zM88 31h15v15H88zM58 68h15v15H58zM88 69h6v13h10M103 66v5"/><path d="M28 57h105" stroke="#00b85c" stroke-width="6"/>',
'<path d="M48 59V37a31 31 0 0 1 62 0v22" stroke-width="12"/><rect x="34" y="44" width="90" height="65" rx="14" fill="#00b85c"/><path d="m58 75 14 14 27-30" stroke="white" stroke-width="8"/><path d="M130 28l9-10m-4 22 15-2" stroke="#eaac00"/>'];
const steps=[
['이용권 준비','따릉이 앱에서 이용할 시간에 맞춰 이용권을 구매하세요.','가끔 탄다면 일일권, 자주 탄다면 정기권을 살펴보세요. 기본시간은 한 번 빌릴 때마다 적용됩니다.'],
['대여소 찾기','앱 지도에서 가까운 대여소와 대여 가능한 자전거 수를 확인하세요.','출발지와 목적지 주변의 대여소를 모두 찾아두세요. 이동하는 동안 수량이 바뀔 수 있어요.'],
['QR로 대여','앱에서 대여하기를 누르고 자전거의 QR 코드를 스캔하세요.','카메라 접근을 허용하고 QR 코드를 화면 안에 맞춰 주세요. 잠금이 풀리고 앱에 대여 중으로 표시되는지 확인하세요.'],
['반납 확인','대여소에 자전거를 세우고 뒷바퀴 잠금장치를 내린 뒤 반납 완료 알림을 확인하세요.','앱에 대여 중으로 표시되면 반납이 끝나지 않았을 수 있어요. 자전거 번호와 대여소 이름을 확인해 고객센터에 문의하세요.']];
const cardsHtml=cur=>steps.map(([a,b],i)=>`<a class="card${i===cur?' cur':''}" href="#guide/${i}" ${i===cur?'aria-current="step"':''}><b>STEP 0${i+1}</b><svg viewBox="0 0 160 120" aria-hidden="true" stroke="#103d32" fill="none" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${shapes[i]}</svg><h3>${a}</h3><p>${b}</p></a>`).join('');

const faq=[
['처음 빌린 곳에 반납해야 하나요?','다른 따릉이 대여소에도 반납할 수 있어요. 반납 완료 알림까지 꼭 확인하세요.'],
['1시간권은 하루에 한 번만 쓸 수 있나요?','이용권 유효기간에는 기본시간 안에 반납하고 다시 빌릴 수 있어요. 기본시간을 초과하면 추가 요금이 발생할 수 있어요.'],
['반납 알림이 오지 않으면 어떻게 하나요?','앱에서 대여 상태를 확인하세요. 대여 중으로 표시되면 대여소와 자전거 번호를 확인하고 공식 고객센터에 문의하세요.'],
['지도에 보이는 수량은 실제 수량인가요?','이 시안은 예시 데이터를 사용합니다. 실제 대여 가능 수량은 따릉이 앱에서 확인하세요.']];
const qHtml=n=>faq.slice(0,n).map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');



/* 라이딩 코스 (시안용 예시 콘텐츠: 거리·시간은 대략적인 예시) */
const courses=[
{t:'한강 석양 코스',tag:'여의도 → 반포',lede:'해 질 무렵 강을 따라 달리며 서울의 스카이라인을 만나는 가장 클래식한 코스.',dist:'약 10km',time:'1시간 안팎',lv:'쉬움',theme:'노을·야경',c:['#ffd8a8','#ffb26b','#3b6f8f'],
 spots:[['여의나루역 대여소','출발 전 대여 가능한 자전거 수를 확인하세요.'],['여의도 한강공원','넓은 잔디와 강변 산책로. 주말에는 사람이 많아 속도를 줄여요.'],['한강 교량 아래 구간','그늘이 있어 잠깐 쉬어 가기 좋아요.'],['반포 한강공원','저녁에는 분수와 야경이 이어지는 마무리 지점.']],
 tip:'일몰 30분 전에 출발하면 가장 예쁜 하늘을 만날 수 있어요. 반납 전 대여소 수량을 꼭 확인하세요.'},
{t:'서울숲에서 뚝섬까지',tag:'숲 · 강변',lede:'숲길의 초록과 강변의 탁 트임을 한 번에. 처음 타는 사람에게 좋은 완만한 길.',dist:'약 6km',time:'40분 안팎',lv:'쉬움',theme:'산책·피크닉',c:['#d6f2c9','#9fdc9c','#5fa86a'],
 spots:[['서울숲 입구','넓은 공원에서 가볍게 몸을 풀며 출발해요.'],['성수 골목','카페와 공방이 많아 잠시 쉬어 가기 좋아요.'],['뚝섬 한강공원','강변을 따라 달리는 시원한 직선 구간.']],
 tip:'공원 안에서는 보행자가 우선이에요. 종소리는 짧게, 속도는 천천히!'},
{t:'도심 속 청계천 라이딩',tag:'도심 · 야간',lede:'빌딩 숲 사이로 흐르는 물길을 따라, 퇴근 후 가볍게 즐기는 도심 코스.',dist:'약 8km',time:'50분 안팎',lv:'보통',theme:'도심·야경',c:['#cfe3f7','#9cc3ec','#5d86b8'],
 spots:[['청계광장 인근 대여소','도심 한가운데에서 출발해요.'],['천변 산책로','조명이 켜지는 저녁이 특히 분위기 있어요.'],['동대문 일대','밤에도 활기찬 거리 풍경을 지나요.']],
 tip:'보행자가 많은 구간이 있으니 자전거에서 내려 끌고 가야 하는 곳은 안내 표지를 확인하세요.'},
{t:'잠실 한강 하프 코스',tag:'잠실 → 뚝섬',lede:'탁 트인 강과 대형 교량, 고층 타워를 배경으로 달리는 시원한 장거리 코스.',dist:'약 12km',time:'1시간 20분 안팎',lv:'보통',theme:'스피드·풍경',c:['#d9e6ff','#8fb2f2','#4a6fb6'],
 spots:[['잠실 한강공원','넓은 주차·휴식 공간에서 출발해요.'],['잠실대교 하부','교량 아래를 지날 때 바람이 시원해요.'],['뚝섬 한강공원','도착 후 편의점과 휴게 공간이 가까워요.']],
 tip:'강바람이 센 날에는 헬멧을 꼭 착용하고 시야를 넓게 확보하세요.'},
{t:'안양천 벚꽃길',tag:'봄 한정',lede:'벚꽃이 피는 계절에만 열리는 분홍빛 터널. 꽃잎이 날리는 길을 천천히.',dist:'약 9km',time:'1시간 안팎',lv:'쉬움',theme:'봄·꽃길',c:['#ffe3ec','#ffb8cf','#8fc78a'],
 spots:[['출발 대여소','꽃놀이 시기에는 수량이 빨리 줄어들 수 있어요.'],['벚꽃 터널 구간','사진을 찍을 때는 길 가장자리에서 잠시 멈춰요.'],['천변 쉼터','돗자리를 펴고 쉬는 사람이 많아요.']],
 tip:'개화 시기에는 평일 오전이 가장 한적해요.'},
{t:'북한산 둘레 입문',tag:'언덕 · 도전',lede:'오르막이 있어 더 짜릿한 코스. 체력에 맞춰 구간을 나눠 도전해 보세요.',dist:'약 14km',time:'2시간 안팎',lv:'어려움',theme:'도전·운동',c:['#e2eadf','#b4c9ad','#6e8f6a'],
 spots:[['출발 대여소','오르막 전에 자전거 상태를 한 번 더 확인해요.'],['완만한 오르막 구간','기어를 낮추고 일정한 속도로 올라가요.'],['정상부 전망 지점','내리막은 반드시 속도를 줄여요.']],
 tip:'무리하지 말고 힘들면 중간 대여소에서 반납해도 좋아요.'}];
const artSvg=(c,i)=>`<div class="art" style="--c1:${c[0]};--c2:${c[1]};--c3:${c[2]}"><span class="no">0${i+1}</span><svg viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><circle cx="${300-i*18}" cy="64" r="30" fill="rgba(255,255,255,.75)"/><path d="M0 124C70 100 130 130 200 112S330 96 400 120V200H0Z" fill="rgba(255,255,255,.28)"/><path d="M0 150C80 134 140 158 220 144S340 134 400 150V200H0Z" fill="rgba(255,255,255,.22)"/></svg></div>`;
const metaChips=c=>`<div class="meta"><span>${c.dist}</span><span>${c.time}</span><span>난이도 ${c.lv}</span></div>`;
function courseHtml(v){
  const idx=/^\d+$/.test(v||'')&&+v<courses.length?+v:-1;
  if(idx<0){
    const [f,...rest]=courses;
    return `<section><div class="mag-head"><div><small>SEOUL BIKE MAGAZINE</small><h2>라이딩 코스 추천</h2></div><span class="vol">VOL.01 · 이번 달 코스</span></div>
    <a class="feature" href="#course/0">${artSvg(f.c,0)}<div class="txt"><span class="kicker">COVER STORY · ${f.tag}</span><h3>${f.t}</h3><p>${f.lede}</p>${metaChips(f)}<span class="more-link">이야기 읽기 →</span></div></a>
    <div class="mgrid">${rest.map((c,j)=>`<a class="mcard" href="#course/${j+1}">${artSvg(c.c,j+1)}<span class="kicker">${c.tag}</span><h3>${c.t}</h3><p>${c.lede}</p>${metaChips(c)}</a>`).join('')}</div>
    <p class="note">시안용 예시 콘텐츠입니다. 코스 거리와 소요 시간은 대략적인 값이며, 실제 코스와 안전 수칙은 현장 표지와 안내를 따라 주세요.</p></section>`;
  }
  const c=courses[idx],p=courses[idx-1],n=courses[idx+1];
  return `<section><article class="post" style="background:none;padding:0;margin:0 auto"><a class="crumb" href="#course">← 라이딩 코스 목록</a><span class="kicker" style="display:block">COURSE 0${idx+1} · ${c.tag}</span><h2>${c.t}</h2><p class="lede">${c.lede}</p>${artSvg(c.c,idx)}
  <div class="facts"><div><small>거리</small><b>${c.dist}</b></div><div><small>소요 시간</small><b>${c.time}</b></div><div><small>난이도</small><b>${c.lv}</b></div><div><small>테마</small><b>${c.theme}</b></div></div>
  <h3>코스 따라가기</h3><ol class="spots">${c.spots.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>
  <div class="quote">“${c.tip}”</div>
  <a class="btn" href="#stations">출발할 대여소 찾기</a>
  <div class="pn">${p?`<a href="#course/${idx-1}">← ${p.t}</a>`:'<span></span>'}${n?`<a class="r" href="#course/${idx+1}">${n.t} →</a>`:''}</div></article></section>`;
}
const icon=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${d}"/></svg>`;

/* 브랜드 스토리: 홈과 #brand 에서 같은 장면을 사용합니다. */
const homeStory=document.querySelector('#home-story');
homeStory.innerHTML=viewBrand.innerHTML+'<button type="button" class="story-skip">스토리 건너뛰기 ↓</button>';
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const behavior=()=>reduceMotion.matches?'auto':'smooth';
let goPay=false; // 홈에서 결제하러 온 경우
let storyRoot=null,storyIO=null,rangeIO=null;

/* 장면이 화면에 들어오면 문장이 차례로 나타나고, 오른쪽 점이 현재 장면을 표시합니다. */
function initStory(root){
  if(storyIO)storyIO.disconnect();
  if(rangeIO)rangeIO.disconnect();
  storyRoot=root;
  document.documentElement.classList.toggle('snap',!!root);
  if(!root)return;
  const panels=[...root.querySelectorAll('.sp')],dots=[...root.querySelectorAll('.story-dots button')];
  panels.forEach(p=>p.classList.remove('on'));
  dots.forEach((d,i)=>d.onclick=()=>panels[i].scrollIntoView({behavior:behavior()}));
  if(!('IntersectionObserver' in window)){panels.forEach(p=>p.classList.add('on'));return}
  storyIO=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.classList.add('on');
    dots.forEach((d,i)=>d.classList.toggle('cur',panels[i]===e.target));
  }),{threshold:.55});
  panels.forEach(p=>storyIO.observe(p));
  /* 화면 가운데가 스토리 구간일 때만 점과 건너뛰기 버튼을 보여 줍니다. */
  rangeIO=new IntersectionObserver(es=>es.forEach(e=>root.classList.toggle('in',e.isIntersecting)),{rootMargin:'-50% 0px -50% 0px'});
  rangeIO.observe(root);
}
document.addEventListener('click',e=>{
  if(e.target.closest('.story-skip'))window.scrollTo({top:storyEnd(),behavior:behavior()});
});

/* 휠·키보드 한 번에 한 장면씩 이동. 동작 줄이기 설정에서는 기본 스크롤을 그대로 둡니다. */
let pageLock=false,lockStart=0,lockTimer=0;
function holdLock(){
  clearTimeout(lockTimer);
  lockTimer=setTimeout(()=>{pageLock=false},Math.max(180,800-(Date.now()-lockStart)));
}
function storyTarget(dir){
  if(!storyRoot)return null;
  const panels=[...storyRoot.querySelectorAll('.sp')];
  if(!panels.length)return null;
  const top=el=>Math.round(el.getBoundingClientRect().top+window.scrollY);
  const points=panels.map(top);
  points.push(top(panels[panels.length-1])+panels[panels.length-1].offsetHeight);
  const y=window.scrollY,first=points[0],last=points[points.length-1];
  if(dir>0?(y<first-5||y>=last-5):(y<=first+5||y>last+5))return null;
  const target=dir>0?points.find(p=>p>y+5):[...points].reverse().find(p=>p<y-5);
  if(target===undefined||Math.abs(target-y)>window.innerHeight+20)return null; /* 화면보다 긴 장면은 기본 스크롤 */
  return target;
}
function stepStory(dir,touch){
  if(reduceMotion.matches&&!touch)return false;
  const target=storyTarget(dir);
  if(target===null)return false;
  if(!pageLock){
    pageLock=true;lockStart=Date.now();
    window.scrollTo({top:target,behavior:behavior()});
  }
  holdLock();
  return true;
}
window.addEventListener('wheel',e=>{
  if(e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;
  if(pageLock){e.preventDefault();holdLock();return}
  if(stepStory(Math.sign(e.deltaY)))e.preventDefault();
},{passive:false});
/* 터치: 한 번 밀면(길이·속도와 관계없이) 한 장면만 이동합니다. */
let swipe=null;
window.addEventListener('touchstart',e=>{
  swipe=storyRoot&&e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY,dy:0,take:null}:null;
},{passive:true});
window.addEventListener('touchmove',e=>{
  if(!swipe||e.touches.length!==1)return;
  const dx=swipe.x-e.touches[0].clientX;
  swipe.dy=swipe.y-e.touches[0].clientY; // 위로 밀면 +
  if(swipe.take===null){
    if(!swipe.dy&&!dx)return;
    swipe.take=Math.abs(swipe.dy)>=Math.abs(dx)&&(pageLock||storyTarget(Math.sign(swipe.dy)||1)!==null);
  }
  if(swipe.take&&e.cancelable)e.preventDefault(); // 관성 스크롤로 여러 장면이 지나가지 않게
},{passive:false});
window.addEventListener('touchend',()=>{
  if(swipe&&swipe.take&&!pageLock&&Math.abs(swipe.dy)>30)stepStory(Math.sign(swipe.dy),true);
  swipe=null;
});
window.addEventListener('touchcancel',()=>{swipe=null});
window.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,button,a,summary'))return;
  const dir=e.key==='PageDown'||e.key==='ArrowDown'||(e.key===' '&&!e.shiftKey)?1:e.key==='PageUp'||e.key==='ArrowUp'||(e.key===' '&&e.shiftKey)?-1:0;
  if(dir&&stepStory(dir))e.preventDefault();
});

/* 홈: 브랜드 스토리 → 헤더(GNB) → 히어로 순서. 다른 화면에서는 헤더를 맨 위로 되돌립니다. */
const header=document.querySelector('header');
let firstView=true; // 처음 접속한 화면이 홈일 때만 스토리부터, 사이트 안에서 홈으로 돌아오면 GNB·히어로부터
if('scrollRestoration' in history)history.scrollRestoration='manual';
const storyEnd=()=>homeStory.hidden?0:homeStory.offsetTop+homeStory.offsetHeight;
/* 스토리를 지나 GNB가 화면 위에 닿으면 스토리를 접어, 위로 올려도 다시 보이지 않게 합니다. (새로고침하면 다시 나옵니다) */
function closeStory(){
  const top=Math.max(0,window.scrollY-homeStory.offsetHeight);
  homeStory.hidden=true;
  initStory(null);
  window.scrollTo(0,top);
}
window.addEventListener('scroll',()=>{
  if(!viewHome.hidden&&!homeStory.hidden&&window.scrollY>=storyEnd()-2)closeStory();
},{passive:true});
function placeHeader(home){
  if(home)homeStory.after(header);
  else document.querySelector('#main').before(header);
}
document.addEventListener('click',e=>{ // 이미 홈일 때 로고를 누르면 GNB·히어로 위치로
  if(e.target.closest('a[href="#home"]')&&!viewHome.hidden)window.scrollTo({top:storyEnd(),behavior:behavior()});
});

function render(){
  destroyStations();
  closePay();
  let [k,v]=location.hash.slice(1).split('/');
  if((k==='login'||k==='signup')&&loggedIn){location.replace('#mypage');return}
  if(!pages[k]&&!['mypage','login','signup'].includes(k))k='home';
  nav.className='';menu.setAttribute('aria-expanded',false);
  nav.innerHTML='<div class="nav-user"><p class="um-name" hidden></p><a class="um my-link" href="#mypage" hidden></a><button type="button" class="um login"></button></div>'+Object.entries(pages).map(([id,n])=>`<a class="${id===k?'on':''}" ${id===k?'aria-current="page"':''} href="#${id}">${n}</a>`).join('');drawLogin();
  const i=[0,1,2,3].includes(+v)&&v!==undefined&&v!==''?+v:0;
  viewHome.hidden=k!=='home';viewBrand.hidden=k!=='brand';page.hidden=k==='home'||k==='brand';
  if(k==='home')homeStory.hidden=!firstView; // 첫 접속이 아니면 스토리 없이 GNB·히어로부터
  initStory(k==='home'?(firstView?homeStory:null):k==='brand'?viewBrand:null);
  placeHeader(k==='home');
  if(k==='home'){
    /* 홈 화면은 index.html 에 고정 HTML로 들어 있습니다. */
  }else if(k==='brand'){
  }else if(k==='stations'){
    page.innerHTML=stationsHtml();
    initStations(page);
  }else if(k==='login'||k==='signup'){
    page.innerHTML=k==='login'?loginHtml():signupHtml();
    initAuth(page,signIn);
  }else if(k==='mypage'){
    page.innerHTML=mypageHtml(loggedIn?userId:'');
    initMypage(page);
  }else if(k==='course'){
    page.innerHTML=courseHtml(v);
  }else{
    const body={
      guide:`<p>궁금한 단계를 선택하면 자세한 안내가 열려요.</p><div class="grid">${cardsHtml(i)}</div><article id="detail"><h3>0${i+1}　${steps[i][0]}</h3><p>${steps[i][2]}</p></article><a class="btn" href="#${i===3?'help':'guide/'+(i+1)}">${i===3?'자주 묻는 질문':'다음 단계 →'}</a>`,
      pass:`<h3 class="pass-title">나에게 맞는 이용권 찾기</h3><p>어떻게 타는지 고르면 어울리는 이용권과 라이딩 경로를 안내해 드려요.</p>
      <div class="rec" id="pass-rec"></div>
      <h3 class="pass-title pass-detail">자세한 이용권 안내</h3>
      <p>‘1시간권’의 1시간은 하루 총 시간이 아니라 <b>한 번 빌릴 때의 기본 대여시간</b>이에요. 시간 안에 반납하면 사용기간 동안 횟수 제한 없이 다시 빌릴 수 있어요.</p>
      <div class="two"><article><small>회원·비회원 구매 가능</small><h3>일일권</h3><p>1,000원부터 · 첫 대여부터 24시간 동안 이용<br>1회 1시간 · 2시간 · 3시간 중 선택</p></article><article><small>회원만 구매 가능</small><h3>정기권</h3><p>3,000원부터 · 7일 · 30일 · 180일 · 365일<br>1회 1시간 · 2시간 중 선택</p></article></div>
      <div class="pass-block"><h3>이용권 요금표</h3><div class="pass-scroll"><table><thead><tr><th scope="col">이용권</th><th scope="col">1회 1시간</th><th scope="col">1회 2시간</th><th scope="col">1회 3시간</th></tr></thead><tbody><tr><th scope="row">일일권</th><td>1,000원</td><td>2,000원</td><td>3,000원</td></tr><tr><th scope="row">정기권 7일</th><td>3,000원</td><td>4,000원</td><td>-</td></tr><tr><th scope="row">정기권 30일</th><td>5,000원</td><td>7,000원</td><td>-</td></tr><tr><th scope="row">정기권 180일</th><td>15,000원</td><td>20,000원</td><td>-</td></tr><tr><th scope="row">정기권 365일</th><td>30,000원</td><td>40,000원</td><td>-</td></tr></tbody></table></div></div>
      <div class="pass-block"><h3>시간을 넘기면 5분당 200원</h3><p>1시간권 기준 예시예요. 90분을 반납 없이 탄다면 1시간 일일권과 추가요금이 2,200원이라 <b>2시간 일일권(2,000원)이 더 저렴</b>해요.</p><div class="pass-scroll"><table><thead><tr><th scope="col">연속 이용</th><th scope="col">초과시간</th><th scope="col">추가요금</th></tr></thead><tbody><tr><th scope="row">60분</th><td>없음</td><td>0원</td></tr><tr><th scope="row">70분</th><td>10분</td><td>400원</td></tr><tr><th scope="row">90분</th><td>30분</td><td>1,200원</td></tr><tr><th scope="row">120분</th><td>60분</td><td>2,400원</td></tr></tbody></table></div><p>추가요금을 내지 않으면 다시 빌릴 수 없어요.</p></div>
      <div class="pass-block"><h3>이렇게 골라 보세요</h3><div class="pass-scroll"><table><thead><tr><th scope="col">이용 상황</th><th scope="col">선택 예시</th></tr></thead><tbody><tr><th scope="row">하루만 짧게 이동</th><td>일일권 1시간</td></tr><tr><th scope="row">하루 동안 여유 있게 라이딩</th><td>일일권 2시간·3시간</td></tr><tr><th scope="row">일주일에 여러 날 이용</th><td>정기권 7일</td></tr><tr><th scope="row">한 달 동안 출퇴근·통학</th><td>정기권 30일</td></tr><tr><th scope="row">꾸준히 장기간 이용</th><td>정기권 365일</td></tr></tbody></table></div><p>요금을 비교한 제안이며 공식 추천 상품 분류는 아니에요.</p></div>
      <div class="pass-block"><h3>반납할 때 꼭 확인하세요</h3><ul><li>빌린 곳과 다른 따릉이 전용 대여소에도 반납할 수 있어요.</li><li>대여소 밖 임시잠금은 반납이 아니며 이용시간이 계속돼요.</li><li>잠금장치를 잠근 뒤 앱의 반납 완료 메시지까지 확인하세요.</li></ul></div>
      <div class="pass-block"><h3>환불 안내 (사용을 시작한 이용권)</h3><div class="pass-scroll"><table><thead><tr><th scope="col">이용권</th><th scope="col">환불 신청 가능 기한</th></tr></thead><tbody><tr><th scope="row">일일권</th><td>사용 후 환불 불가</td></tr><tr><th scope="row">정기권 7일</th><td>이용 개시일부터 2일 이내</td></tr><tr><th scope="row">정기권 30일</th><td>이용 개시일부터 7일 이내</td></tr><tr><th scope="row">정기권 180일</th><td>이용 개시일부터 60일 이내</td></tr><tr><th scope="row">정기권 365일</th><td>이용 개시일부터 150일 이내</td></tr></tbody></table></div><p>환불액은 경과 기간에 따라 달라지며, 기한 안이어도 없을 수 있어요. 앱의 <b>내 정보 → 내 이용권</b>에서 신청해요.</p></div>
      <div class="pass-block"><h3>가족권</h3><p>만 13세 미만 어린이가 보호자 감독 아래 이용하는 별도 제도예요. 가족 인증이 필요하며, 요금과 대상 범위는 앱의 최신 안내를 확인하세요.</p></div>
      <p class="pass-src">2026.12.21 확인 · 서울시·서울시설공단 공개 안내 기준. 요금과 정책은 바뀔 수 있으니 구매 전 최신 안내를 확인하세요.</p>`,
      help:`<p>대여와 반납 중 궁금한 내용을 선택하세요.</p>${qHtml(4)}<p>문제가 해결되지 않으면 공식 사이트의 고객센터를 이용하세요.</p>`}[k];
    const n=Object.keys(pages).indexOf(k)+1;
    page.innerHTML=`<section><small>SEOUL BIKE　/　0${n}</small><h2>${pages[k]}</h2>${body}</section>`;
    if(k==='pass'){ // 홈의 추천 영역을 그대로 복사해 사용
      const box=document.querySelector('#pass-rec');
      box.appendChild(document.querySelector('#rec .rec-wrap').cloneNode(true));
      bindRec(box);
    }
  }
  if(k==='guide'&&v!==undefined&&v!=='')document.querySelector('#detail').scrollIntoView({block:'nearest'});
  else if(k==='home'&&v==='rec'&&!firstView)document.querySelector('#rec').scrollIntoView();
  else scrollTo(0,0);
  if(k==='pass'&&goPay){
    const card=document.querySelector('#pass-rec .rec-result');
    card.scrollIntoView({block:'start'});
    card.querySelector('[data-pay="buy"]').focus({preventScroll:true});
  }
  goPay=false;
  firstView=false;
}
/* 홈: 이용 방식에 맞는 이용권·경로 추천 (요금은 2026.12.21 확인 기준, 경로는 시안용 예시) */
const passPrice={day:[1000,2000,3000],7:[3000,4000],30:[5000,7000],365:[30000,40000]};
const useTypes={
  short:{pass:'day',hour:1,why:'한 번 60분 이내로 이동한다면 일일권이면 충분해요.',routes:[1,2,0,4]},
  leisure:{pass:'day',hour:2,why:'중간 반납 없이 탈 시간에 맞춰 일일권 시간을 고르세요.',routes:[0,3,5,4]},
  week:{pass:7,hour:1,why:'일주일에 여러 날 탄다면 7일 정기권과 일일권 가격을 비교해 보세요.',routes:[2,1,4,0]},
  commute:{pass:30,hour:1,why:'한 달 동안 반복해서 탄다면 30일 정기권이 어울려요.',routes:[2,1,0]},
  long:{pass:365,hour:1,why:'일 년 내내 생활 교통수단으로 탄다면 365일 정기권이 어울려요.',routes:[3,5,0,4]}
};
const courseMinutes=[60,40,50,80,60,120]; // courses 배열 순서와 같은 예시 소요 시간
const won=n=>n.toLocaleString('ko-KR')+'원';
function drawRec(root){
  const recForm=root.querySelector('.rec-form');
  const use=recForm.querySelector('[name="use"]:checked').value;
  const t=useTypes[use],isDay=t.pass==='day';
  const three=recForm.querySelector('[name="hour"][value="3"]');
  three.disabled=!isDay; // 3시간권은 일일권에만 있음
  three.closest('label').title=isDay?'':'정기권에는 3시간권이 없어요';
  if(!isDay&&three.checked)recForm.querySelector('[name="hour"][value="2"]').checked=true;
  const hour=+recForm.querySelector('[name="hour"]:checked').value;
  const limit=hour*60-10; // 반납 여유 10분
  let ids=t.routes.filter(i=>courseMinutes[i]<=limit);
  if(!ids.length)ids=[1,2].filter(i=>courseMinutes[i]<=limit);
  const name=(isDay?'일일권':`정기권 ${t.pass}일`)+` · 1회 ${hour}시간`;
  const same=isDay?'':`<p>같은 ${hour}시간 일일권(${won(passPrice.day[hour-1])})과 비교하면 ${t.pass}일 중 ${+(passPrice[t.pass][hour-1]/passPrice.day[hour-1]).toFixed(1)}일 넘게 탈 때 정기권이 더 저렴해요.</p>`;
  const warn=isDay?'':'<p class="rec-warn">정기권에는 3시간권이 없어요. 3시간을 이어 타려면 일일권을 선택하세요.</p>';
  const price=won(passPrice[t.pass][hour-1]);
  const wasOpen=!!root.querySelector('.rec-routes[open]'); // 경로를 펼쳐 둔 상태 유지
  const pay=root.id==='pass-rec'?`<div class="pay-btns"><button type="button" class="btn yellow" data-pay="buy">${price} 결제하기</button><button type="button" class="btn pay-gift" data-pay="gift">이용권 선물하기</button></div><p class="pay-note">시안 화면이며 실제 결제되지 않습니다.</p>`:'';
  const goBtn=root.id==='pass-rec'?'':`<div class="pay-btns"><button type="button" class="btn go-pay">이 이용권 결제하러 가기 →</button></div>`;
  root.querySelector('.rec-result').innerHTML=`<span class="kicker">추천 이용권</span><h3>${name}</h3><b class="rec-price">${price}</b>${pay}
    <p>${t.why}</p>${same}<p>${isDay?'첫 대여부터 24시간':`${t.pass}일`} 동안, 매번 ${hour}시간 이내에 반납하면 다시 빌릴 수 있어요. 초과하면 5분당 200원이 추가됩니다.</p>${warn}${goBtn}
    <details class="rec-routes"${wasOpen?' open':''}><summary>${hour}시간 안에 달리기 좋은 경로 (예시)</summary>
    ${ids.slice(0,2).map(i=>{const c=courses[i];return `<a class="rec-route" href="#course/${i}"><b>${c.t} →</b><span>${c.spots[0][0]} → ${c.spots[c.spots.length-1][0]}</span><span>${c.dist} · ${c.time} · 난이도 ${c.lv}</span></a>`}).join('')}
    <a class="btn yellow" href="#stations">출발 대여소 찾기</a></details>`;
  root.querySelectorAll('[data-pay]').forEach(b=>{b.onclick=()=>openPay(b.dataset.pay,name,price)});
}

/* 결제·선물 시안 창: 실제 결제나 정보 전송은 하지 않습니다. */
function openPay(mode,name,price){
  closePay();
  const gift=mode==='gift';
  const d=document.createElement('dialog');
  d.className='pay-dialog';
  d.setAttribute('aria-labelledby','pay-title');
  d.innerHTML=`<form>
    <h3 id="pay-title">${gift?'이용권 선물하기':'이용권 결제'}</h3>
    <p class="pay-item"><span>${name}</span><b>${price}</b></p>
    ${gift?`<label class="pay-field">받는 사람<input type="text" name="to" maxlength="20" placeholder="예) 따릉이 친구" autocomplete="off" required></label>
    <label class="pay-field">메시지<input type="text" name="msg" maxlength="40" placeholder="예) 이번 주말에 같이 타자!" autocomplete="off"></label>`:''}
    <fieldset><legend>결제 수단</legend>
      ${['신용·체크카드','간편결제','휴대폰 결제'].map((m,i)=>`<label class="rec-chip"><input type="radio" name="method" value="${m}"${i?'':' checked'}><span><b>${m}</b></span></label>`).join('')}
    </fieldset>
    <p class="pay-warn">포트폴리오용 시안입니다. 실제 결제·선물 발송은 되지 않고, 입력한 내용은 저장하거나 보내지 않아요.</p>
    <div class="pay-actions"><button type="button" class="pay-cancel">닫기</button><button type="submit" class="btn">${gift?'선물 결제하기':'결제하기'} (시안)</button></div>
  </form>`;
  document.body.appendChild(d);
  d.addEventListener('close',()=>d.remove());
  d.querySelector('.pay-cancel').onclick=()=>d.close();
  d.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    const to=gift?e.target.elements.to.value.trim():'';
    d.innerHTML=`<div class="pay-done"><h3 id="pay-title">${gift?'선물 화면 시안 완료':'결제 화면 시안 완료'}</h3><p></p><button type="button" class="btn">확인</button></div>`;
    d.querySelector('p').textContent=(gift&&to?`${to}님께 `:'')+`${name} (${price}) ${gift?'선물':'결제'} 흐름을 확인했어요. 실제로 결제된 금액은 없습니다.`;
    d.querySelector('button').onclick=()=>d.close();
  };
  d.showModal();
}
function closePay(){
  document.querySelectorAll('.pay-dialog').forEach(d=>d.remove());
}
function bindRec(root){
  const form=root.querySelector('.rec-form');
  form.addEventListener('change',e=>{
    if(e.target.name==='use'){ // 이용 방식을 바꾸면 어울리는 시간으로 맞춤
      const h=form.querySelector(`[name="hour"][value="${useTypes[e.target.value].hour}"]`);
      h.disabled=false;h.checked=true;
    }
    drawRec(root);
  });
  form.addEventListener('submit',e=>e.preventDefault());
  drawRec(root);
  if(root.id==='rec'){ // 홈의 결과 카드를 누르면 선택한 그대로 이용권 안내 페이지의 결제 단계로 이동
    root.querySelector('.rec-result').addEventListener('click',e=>{
      if(e.target.closest('a,details,[data-pay]'))return; // 경로 펼치기와 링크는 원래 동작 유지
      goPay=true;
      location.hash='#pass';
    });
  }
}
bindRec(document.querySelector('#rec'));

document.addEventListener('click',e=>{const b=e.target.closest('[data-rail]');if(b){const r=document.querySelector('#rail');r.scrollBy({left:+b.dataset.rail*r.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}});
onhashchange=render;render();
