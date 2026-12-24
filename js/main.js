const pages={stations:'대여소 찾기',guide:'이용 방법',pass:'이용권 안내',course:'라이딩 코스',brand:'브랜드 스토리',help:'자주 묻는 질문'};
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

const shapes=[ // 홈 타임라인(index.html)과 같은 그림
'<rect x="47" y="6" width="66" height="108" rx="13" fill="white"></rect><path d="M71 17h18M74 103h12"></path><g transform="rotate(-8 106 68)"><rect x="66" y="44" width="80" height="48" rx="8" fill="#ffd65a"></rect><path d="M124 46v44" stroke-dasharray="3 7"></path><path d="m82 68 9 9 17-18"></path></g>',
'<path d="M14 54 58 40l44 14 44-14v60l-44 14-44-14-44 14Z" fill="white"></path><path d="M58 40v60m44-46v60" ></path><path d="M14 94l44-16 44 14 44-18" stroke="#79c9f5"></path><path d="M80 80C66 64 54 50 54 33a26 26 0 0 1 52 0c0 17-12 31-26 47Z" fill="#237751"></path><circle cx="80" cy="33" r="10" fill="white"></circle>',
'<rect x="47" y="6" width="66" height="108" rx="13" fill="white"></rect><path d="M71 17h18M74 103h12"></path><path d="M61 31h14v14H61zM85 31h14v14H85zM61 68h14v14H61zM85 68h5v5h-5zM94 77h5v5h-5zM94 68h5"></path><path d="M32 56.5h96" stroke="#237751" stroke-width="6"></path>',
'<path d="M49 59V37a31 31 0 0 1 62 0v22" stroke-width="12"></path><rect x="35" y="47" width="90" height="65" rx="14" fill="#237751"></rect><path d="m59 78 14 14 27-30" stroke="white" stroke-width="8"></path><path d="M130 30l9-10m-4 22 15-2" stroke="#eaac00"></path>'];
const steps=[
['이용권 준비','따릉이 앱에서 이용할 시간에 맞춰 이용권을 구매하세요.','가끔 탄다면 일일권, 자주 탄다면 정기권을 살펴보세요. 기본시간은 한 번 빌릴 때마다 적용됩니다.'],
['대여소 찾기','앱 지도에서 가까운 대여소와 대여 가능한 자전거 수를 확인하세요.','출발지와 목적지 주변의 대여소를 모두 찾아두세요. 이동하는 동안 수량이 바뀔 수 있어요.'],
['QR로 대여','앱에서 대여하기를 누르고 자전거의 QR 코드를 스캔하세요.','카메라 접근을 허용하고 QR 코드를 화면 안에 맞춰 주세요. 잠금이 풀리고 앱에 대여 중으로 표시되는지 확인하세요.'],
['반납하기','대여소에 자전거를 세우고 뒷바퀴 잠금장치를 내린 뒤 반납 완료 알림을 확인하세요.','앱에 대여 중으로 표시되면 반납이 끝나지 않았을 수 있어요. 자전거 번호와 대여소 이름을 확인해 고객센터에 문의하세요.']];
const guideNav=cur=>`<ol class="gd-steps" aria-label="이용 방법 단계" style="--si:${cur}">${steps.map(([a],i)=>`<li><a href="#guide/${i}"${i===cur?' aria-current="step"':''}><svg viewBox="0 0 160 120" aria-hidden="true" stroke="#103d32" fill="none" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${shapes[i]}</svg><span class="gd-t"><i>0${i+1}</i><b class="lg">${a}</b><b class="sm">${['준비','찾기','대여','반납'][i]}</b></span>${i===cur?'<span class="sr-only"> (현재 단계)</span>':''}</a></li>`).join('')}</ol>`;

/* 자주 묻는 질문 서브페이지: 데이터는 js/faq-data.js */
const faqHtml=()=>`<p>궁금한 내용을 검색하거나 분류를 골라 보세요.</p>
  <div class="fq-search" role="search"><input type="search" id="fq-q" placeholder="검색어를 입력하세요 (예: 환불, 잠금)" aria-label="질문 검색"></div>
  <div class="fq-cats" role="group" aria-label="질문 분류">${['전체',...FAQ_CATS].map((c,i)=>`<button type="button" class="cl-chip" data-cat="${i?c:''}" aria-pressed="${!i}">${c} <span>${i?FAQ_DATA.filter(f=>f[0]===c).length:FAQ_DATA.length}</span></button>`).join('')}</div>
  <p class="fq-count" aria-live="polite"></p>
  <div class="fq-list">${FAQ_DATA.map(([c,q,a])=>`<details data-cat="${c}"><summary><span><small>${c}</small>${q}</span></summary><p>${a}</p></details>`).join('')}</div>
  <p class="fq-empty" hidden>검색 결과가 없어요. 다른 검색어를 입력해 보세요.</p>`;
function bindFaq(){
  const input=page.querySelector('#fq-q'),chips=[...page.querySelectorAll('.fq-cats button')],items=[...page.querySelectorAll('.fq-list details')];
  const count=page.querySelector('.fq-count'),empty=page.querySelector('.fq-empty');
  const norm=t=>t.toLowerCase().replace(/\s/g,'');
  let cat='';
  const run=()=>{
    const q=norm(input.value);let n=0;
    items.forEach(d=>{const show=(!cat||d.dataset.cat===cat)&&(!q||norm(d.textContent).includes(q));d.hidden=!show;if(show)n++;});
    count.textContent=`질문 ${n}개`;empty.hidden=n>0;
  };
  input.addEventListener('input',run);
  chips.forEach(b=>b.addEventListener('click',()=>{cat=b.dataset.cat;chips.forEach(x=>x.setAttribute('aria-pressed',x===b));run();}));
  run();
}



/* 라이딩 코스: 서울시설공단 「따릉이길 20코스」(시민 공모전 선정) 데이터를 js/course-data.js 에서 불러옵니다.
   소요 시간은 평균 시속 10km 기준의 대략적인 예시입니다. */
const sentence=t=>{const one=t.replace(/\s+/g,' ').trim(),m=one.match(/^.{15,110}?[.!?](\s|$)/),r=(m?m[0]:one).trim();return r.length>80?r.slice(0,78).replace(/\s+\S*$/,'')+'…':r};
const courses=SISUL_COURSES.map(c=>{
  const mins=Math.max(10,Math.round(c.dist*6/5)*5);
  const short=x=>x.replace(/^\d+\s*\.?\s*/,'').replace(/\s*\(.*?\)/g,'').trim();
  return {t:c.name,tag:`${short(c.start)} → ${short(c.end)}`,lede:sentence(c.text),dist:`약 ${c.dist}km`,time:mins>=60?`${Math.floor(mins/60)}시간${mins%60?' '+mins%60+'분':''} 안팎`:`${mins}분 안팎`,min:mins,km:Number(c.dist),area:c.district,
    text:c.text,imgs:c.imgs,start:c.start,mid:c.mid,end:c.end,path:c.path,map:c.map,n:c.n}}); // 소요 시간은 시속 10km 기준 예시
const artImg=(c,i)=>`<div class="art has-img"><img src="${c.imgs[0]}" alt="${c.t} 코스 사진" loading="lazy"><span class="no">${String(i+1).padStart(2,'0')}</span></div>`;
const metaChips=c=>`<div class="meta"><span>${c.dist}</span><span>${c.time}</span><span>${c.area}</span></div>`;
const courseCard=(c,i)=>`<a class="mcard" href="#course/${i}">${artImg(c,i)}<span class="kicker">${c.tag}</span><h3>${c.t}</h3><p>${c.lede}</p>${metaChips(c)}</a>`;
const SRC_NOTE='코스명·사진·설명은 「서울을 따라서! 따릉이길 시민추천 공모전」에 참여한 시민이 작성한 내용이며, 출처는 서울시설공단 따릉이길 20코스 안내입니다. 소요 시간은 시속 10km 기준의 대략적인 예시예요. 실제 코스와 안전 수칙은 현장 표지와 안내를 따라 주세요.';
/* 코스 목록 상단 추천: 기존 코스 데이터에서 숲길·한강·야경 사진이 실제로 맞는 코스를 골랐습니다. */
const CL_PICK={big:0,han:8,night:10};
const clCard=(c,i)=>`<a class="cl-card" href="#course/${i}"><div class="cl-card-img"><img src="${c.imgs[0]}" alt="${c.t} 코스 사진" width="1200" height="685" loading="lazy"></div><h3>${c.t}</h3><p>${c.lede}</p><div class="cl-meta"><span>${c.dist}</span><span>${c.time}</span><span>${c.area}</span></div></a>`;
/* 코스 목록: 지역·거리 필터와 '더 보기'(6개씩). 페이지를 새로 고치지 않고 이 영역만 다시 그립니다. */
function bindCourses(root){
  const grid=root.querySelector('.cl-grid');if(!grid)return;
  const st={area:'all',dist:'all',n:6},STEP=6;
  const count=root.querySelector('.cl-count'),empty=root.querySelector('.cl-empty'),more=root.querySelector('.cl-more-btn'),mw=root.querySelector('.cl-morewrap');
  const okDist=c=>st.dist==='all'||(Number.isFinite(c.km)&&(st.dist==='s'?c.km<=5:st.dist==='m'?c.km>5&&c.km<=10:c.km>10));
  const list=()=>courses.map((c,i)=>[c,i]).filter(([c])=>(st.area==='all'||c.area===st.area)&&okDist(c));
  function draw(append){
    const all=list(),show=all.slice(0,st.n);
    if(append)grid.insertAdjacentHTML('beforeend',show.slice(grid.children.length).map(([c,i])=>clCard(c,i)).join(''));
    else grid.innerHTML=show.map(([c,i])=>clCard(c,i)).join('');
    revealIn('.cl-card');
    count.textContent=`전체 ${courses.length}개 중 ${all.length}개 코스 · ${show.length}개 표시`;
    empty.hidden=all.length>0;mw.hidden=show.length>=all.length;
    const left=all.length-show.length;more.textContent=left>0?`코스 더 보기 (${Math.min(left,STEP)}개)`:'코스 더 보기';
    root.querySelectorAll('.cl-chip[data-f]').forEach(b=>b.setAttribute('aria-pressed',String(st[b.dataset.f]===b.dataset.v)));
  }
  root.addEventListener('click',e=>{
    const b=e.target.closest('.cl-chip,.cl-more-btn');if(!b)return;
    if(b.classList.contains('cl-more-btn')){st.n+=STEP;draw(true)}
    else if(b.classList.contains('cl-reset')){st.area=st.dist='all';st.n=STEP;draw(false)}
    else{st[b.dataset.f]=b.dataset.v;st.n=STEP;draw(false)}
  });
  draw(false);
  revealIn('.cl-head small,.cl-head h2,.cl-head p,.cl-big,.cl-sm,.cl-all-h,.cl-filters,.cl-morewrap,.cl-sec>.note');
}
function courseHtml(v){
  const idx=/^\d+$/.test(v||'')&&+v<courses.length?+v:-1;
  if(idx<0){
    const big=courses[CL_PICK.big],han=courses[CL_PICK.han],night=courses[CL_PICK.night];
    const info=c=>`${c.dist} · ${c.time}`;
    const sm=(c,i,cat)=>`<a class="cl-sm" href="#course/${i}"><div class="cl-sm-img"><img src="${c.imgs[0]}" alt="${c.t} 코스 사진" width="1200" height="685" loading="lazy"></div><div class="cl-sm-t"><span class="cl-cat">${cat}</span><h3>${c.t}</h3><span class="cl-info">${info(c)}</span><span class="cl-go">코스 보기 →</span></div></a>`;
    return `<section class="cl-sec">
    <div class="cl-head"><small>SEOUL BIKE MAGAZINE</small><h2>오늘은 어떤 서울을 달릴까요?</h2><p>숲길부터 한강 야경까지, 마음에 드는 풍경을 골라보세요.</p></div>
    <div class="cl-pick">
      <a class="cl-big" href="#course/${CL_PICK.big}"><img src="${big.imgs[0]}" alt="${big.t} 코스 사진" width="1200" height="685" fetchpriority="high"><div class="cl-big-t"><span class="cl-cat">숲길 라이딩</span><h3>${big.t}</h3><p>${big.lede}</p><span class="cl-info">${info(big)}</span><span class="cl-go">코스 자세히 보기 →</span></div></a>
      <div class="cl-side">${sm(han,CL_PICK.han,'한강 라이딩')}${sm(night,CL_PICK.night,'야경 라이딩')}</div>
    </div>
    <div class="cl-all">
      <div class="cl-all-h"><h3>전체 코스 둘러보기</h3><p class="cl-count" aria-live="polite"></p></div>
      <div class="cl-filters">
        <div class="cl-fg" role="group" aria-label="지역"><span class="cl-fl">지역</span>${[['all','전체'],['강북','강북'],['강남','강남']].map(([v,t])=>`<button type="button" class="cl-chip" data-f="area" data-v="${v}" aria-pressed="${v==='all'}">${t}</button>`).join('')}</div>
        <div class="cl-fg" role="group" aria-label="거리"><span class="cl-fl">거리</span>${[['all','전체'],['s','5km 이하'],['m','5km 초과~10km 이하'],['l','10km 초과']].map(([v,t])=>`<button type="button" class="cl-chip" data-f="dist" data-v="${v}" aria-pressed="${v==='all'}">${t}</button>`).join('')}</div>
      </div>
      <div class="cl-grid"></div>
      <div class="cl-empty" hidden><p>조건에 맞는 코스가 없습니다.</p><button type="button" class="cl-chip cl-reset">필터 초기화</button></div>
      <div class="cl-morewrap"><button type="button" class="btn cl-more-btn">코스 더 보기</button></div>
    </div>
    <p class="note">${SRC_NOTE}</p></section>`;
  }
  const c=courses[idx],p=courses[idx-1],n=courses[idx+1];
  const pts=[['출발',c.start],...(c.mid?[['경유',c.mid]]:[]),['도착',c.end]];
  return `<section><article class="post course-post" style="background:none;padding:0;margin:0 auto"><a class="crumb" href="#course">← 라이딩 코스 목록</a><span class="kicker" style="display:block">COURSE ${String(idx+1).padStart(2,'0')} · ${c.area}</span><h2>${c.t}</h2><div class="facts"><div><small>거리</small><b>${c.dist}</b></div><div><small>예상 소요 시간</small><b>${c.time}</b></div><div><small>지역</small><b>${c.area}</b></div><div><small>대여소</small><b>${pts.length}곳</b></div></div><div class="course-top">${artImg(c,idx)}<div class="course-follow"><h3>코스 따라가기</h3><ol class="spots">${c.path.map(a=>`<li><b>${a}</b></li>`).join('')}</ol></div></div></div>
  <div class="course-text">${c.text.split('\n').map(t=>`<p>${t}</p>`).join('')}</div>
  ${c.imgs.length>1?`<div class="course-gallery">${c.imgs.slice(1).map((u,k)=>`<img src="${u}" alt="${c.t} 코스 사진 ${k+2}" loading="lazy">`).join('')}</div>`:''}
  <div class="course-ptsmap"><div class="course-ptsbox"><div class="course-pts">${pts.map(([k,v])=>`<div><small>${k} 대여소</small><b>${v}</b></div>`).join('')}</div><div class="actions"><a class="btn" href="#stations"${stationById.has(courseStarts[idx])?` data-open-station="${courseStarts[idx]}"`:''}>출발할 대여소 찾기</a>${c.map?`<a class="btn ghost" href="${c.map}" target="_blank" rel="noopener noreferrer">네이버 지도에서 보기</a>`:''}</div></div>${c.n?`<figure class="course-map"><img src="img/course-map/${String(c.n).padStart(2,'0')}.webp" alt="서울 지도에서 ${c.n}코스 위치" loading="lazy"><figcaption>${c.n}코스 위치 (서울시설공단 안내 지도 확대)</figcaption></figure>`:''}</div>
  <p class="note" style="margin-top:22px">${SRC_NOTE}</p>
  <div class="pn">${p?`<a href="#course/${idx-1}">← ${p.t}</a>`:'<span></span>'}${n?`<a class="r" href="#course/${idx+1}">${n.t} →</a>`:''}</div></article></section>`;
}
/* 홈의 코스 목록(가로 스크롤): 앞쪽 8개 코스 */
/* 홈의 코스 목록: 큰 카드 1 + 작은 카드 2를 한 장(페이지)으로, 무작위 9개 코스를 3장에 나눠 가로로 스와이프합니다. */
(function(){
  const rail=document.querySelector('#rail');
  const rc=(c,i,big)=>`<a class="rc ${big?'big':'sm'}" href="#course/${i}" draggable="false"><img src="${c.imgs[0]}" alt="${c.t} 코스 사진" loading="lazy" draggable="false"><div class="rc-t"><span class="kicker">${c.area} · ${c.dist} · ${c.time}</span><h3>${c.t}</h3>${big?`<p>${c.lede}</p>`:''}</div></a>`;
  // 전체 코스에서 무작위로 9개를 뽑아 3개씩 한 장으로 묶습니다. 페이지를 열 때마다 구성이 바뀝니다.
  const pick=[...courses.keys()];
  for(let i=pick.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pick[i],pick[j]]=[pick[j],pick[i]]}
  rail.classList.add('rail-irr');
  rail.innerHTML=[0,1,2].map(k=>{const [a,b,c]=pick.slice(k*3,k*3+3);
    return `<div class="rp${k%2?' alt':''}">${rc(courses[a],a,true)}${rc(courses[b],b)}${rc(courses[c],c)}</div>`}).join('');
  const pages=[...rail.querySelectorAll('.rp')],reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const cur=()=>Math.round(rail.scrollLeft/(pages[1].offsetLeft-pages[0].offsetLeft));
  const go=i=>rail.scrollTo({left:pages[(i+pages.length)%pages.length].offsetLeft-pages[0].offsetLeft,behavior:reduce.matches?'auto':'smooth'});
  /* 마우스 드래그: 놓으면 가장 가까운 장으로 맞춤. 드래그했다면 링크 이동은 막습니다. */
  let down=false,sx=0,sl=0,moved=false;
  rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;down=true;moved=false;sx=e.clientX;sl=rail.scrollLeft;rail.classList.add('drag')});
  addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>5)moved=true;rail.scrollLeft=sl-dx});
  addEventListener('pointerup',()=>{if(!down)return;down=false;rail.classList.remove('drag');
    const w=pages[1].offsetLeft-pages[0].offsetLeft,dx=rail.scrollLeft-sl;
    const base=Math.round(sl/w),i=Math.abs(dx)>w*.15?base+(dx>0?1:-1):base;
    rail.scrollTo({left:Math.min(pages.length-1,Math.max(0,i))*w,behavior:'smooth'})});
  rail.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}},true);
  /* 자동 스와이프: 마우스를 올리거나 잡고 있을 때, 화면 밖일 때, 동작 줄이기 설정에서는 멈춥니다. */
  let hover=false,visible=false;
  rail.addEventListener('mouseenter',()=>hover=true);rail.addEventListener('mouseleave',()=>hover=false);
  rail.addEventListener('focusin',()=>hover=true);rail.addEventListener('focusout',()=>hover=false);
  rail.addEventListener('touchstart',()=>hover=true,{passive:true});rail.addEventListener('touchend',()=>setTimeout(()=>hover=false,2500));
  if('IntersectionObserver' in window)new IntersectionObserver(es=>visible=es[0].isIntersecting).observe(rail);else visible=true;
  setInterval(()=>{if(down||hover||!visible||document.hidden||reduce.matches||rail.offsetParent===null)return;go(cur()+1)},4500);
  window.railGo=go;window.railCur=cur;
})();

/* 이용 방법 상세: 따릉이_홈페이지_이용방법_상세안내.md 내용 (공식 대여 방법·반납 및 재대여 방법 안내를 시안에 맞게 재구성) */
const guideData=[
 {title:'이용하기 전에 이용권을 준비해 주세요',intro:'따릉이 앱에서 이용권을 구매한 뒤 자전거를 대여할 수 있어요.',
  list:[['앱 실행','따릉이 앱을 실행해 주세요.','자전거 대여에 사용할 따릉이 앱을 열어 주세요.'],['이용권 선택','이용권을 선택해 주세요.','이용 계획에 맞는 이용권을 선택해 주세요. 이용권 종류와 요금은 ‘이용권 안내’에서 확인할 수 있어요.'],['결제 완료','결제를 완료해 주세요.','이용권 구매를 마쳤다면 대여할 자전거를 찾아보세요.']],
  acts:[]},
 {title:'가까운 대여소와 자전거를 확인해 주세요',intro:'따릉이 앱 지도에서 주변 대여소와 대여 가능한 자전거 수를 확인해 주세요.',
  list:[['지도 확인','앱에서 대여소 지도를 확인해 주세요.','출발할 장소 주변의 대여소를 찾아보세요.'],['수량 확인','대여 가능한 자전거 수를 확인해 주세요.','이용할 자전거가 있는 대여소를 선택해 주세요.'],['대여소 이동','대여소로 이동해 주세요.','도착한 뒤 대여할 자전거를 고르고, 다음 단계의 QR 대여를 진행해 주세요.']],
  box:{kind:'warn',b:'도착할 곳의 대여소도 미리 확인해 주세요.',t:'반납할 위치를 알아두면 이동 계획을 세우기 편해요.'},
  acts:[]},
 {title:'QR코드를 스캔하고 잠금 해제를 확인해 주세요',intro:'QR형 따릉이의 단말기는 뒷바퀴 위쪽에 있어요. 앱에서 QR코드를 스캔해 대여해 주세요.',
  list:[['대여하기','앱에서 ‘대여하기’를 눌러 주세요.','이용권을 준비한 뒤 대여를 시작해 주세요.'],['QR 스캔','자전거 단말기의 QR코드를 스캔해 주세요.','뒷바퀴 위쪽에 있는 QR코드를 휴대폰으로 비춰 주세요.'],['잠금 해제','잠금장치가 열렸는지 확인해 주세요.','잠금이 풀린 뒤 자전거를 거치대에서 꺼내 주세요.'],['출발 전 점검','자전거 상태를 확인하고 출발해 주세요.','타이어, 브레이크, 체인에 이상이 없는지 확인해 주세요.']],
  box:{kind:'warn',b:'잠금이 풀리기 전에 자전거를 끌지 마세요.',t:'잠긴 자전거를 끌고 가면 경보음이 울려요.'},
  note:'음주 운전, 주행 중 휴대전화 사용, 이어폰 사용은 금지예요.',
  acts:[]},
 {title:'대여소에 반납하고 완료 알림까지 확인해 주세요',intro:'자전거를 세우는 것만으로는 반납이 끝나지 않아요. 잠금장치를 잠근 뒤 반납 완료 알림까지 확인해 주세요.',
  list:[['대여소 이동','따릉이 대여소로 이동해 주세요.','안내간판이 있는 대여소에 자전거를 반납해 주세요.'],['거치대에 세우기','자전거를 거치대에 세워 주세요.','자전거를 거치대에 올려놓고 안정적으로 세워 주세요.'],['잠금장치 잠그기','뒷바퀴 잠금장치를 내려 주세요.','잠금장치를 아래로 당겨 잠가 주세요.'],['알림 확인','반납 안내 음성과 알림을 확인해 주세요.','반납되었다는 안내 음성을 듣고, 휴대폰으로 전송되는 반납 완료 알림까지 확인해 주세요.']],
  box:{kind:'warn',b:'반납 완료 알림까지 확인해야 안심할 수 있어요.',t:'반납이 완료된 것을 확인한 후 자리를 떠나 주세요.'},
  acts:[],lock:true}];
const lockInfo={title:'이용 중 잠깐 멈출 때는 임시잠금',intro:'이용 중 잠시 자전거를 세워둘 때는 대여소 밖에서도 임시잠금을 사용할 수 있어요.',
  list:[['잠그기','잠금장치를 잠가 주세요.','자전거의 잠금장치를 아래로 당겨 주세요.'],['상태 확인','앱에서 임시잠금 상태를 확인해 주세요.','따릉이 앱에 임시잠금 메시지가 표시되는지 확인해 주세요.'],['해제','다시 출발할 때 앱에서 해제해 주세요.','앱의 ‘임시잠금 해제’ 버튼을 눌러 주세요.']],
  b:'다시 이용하려면 반납이 완료된 뒤 재대여해 주세요.',t:''};
const gList=l=>`<ol class="g-do">${l.map(([a,b,t],i)=>`<li><em aria-hidden="true">${i+1}</em><div><b>${b}</b><span>${t}</span></div></li>`).join('')}</ol>`;
/* 이용 방법 일러스트: 선은 모두 무채색, 초록색(#237751)은 꼭 필요한 곳에만 씁니다. */
const G='#237751',K='#2b2f2d',M='#8d9390';
const bike=(t,sw=3)=>`<g transform="${t}" stroke="${K}" stroke-width="${sw}"><circle cx="25" cy="55" r="24"/><circle cx="115" cy="55" r="24"/><path d="M25 55 45 22h50l20 33M65 55 45 22M65 55l30-33M38 20h16M92 22v-10h14"/><rect x="98" y="0" width="24" height="14" rx="2"/></g>`;
const ico={
 ticket:`<g transform="rotate(-12 32 28)"><rect x="6" y="14" width="52" height="30" rx="6"/>${bike('translate(15 19) scale(.24)',6).replace(new RegExp(K,'g'),G)}</g>`,
 cal:`<rect x="10" y="12" width="44" height="40" rx="6"/><path d="M10 24h44M20 6v12M44 6v12"/><path d="M20 33h2M31 33h2M42 33h2M20 43h2M31 43h2" stroke-width="4"/><path d="M42 43h2" stroke="${G}" stroke-width="4"/>`,
 pin:`<path d="M32 54C16 36 12 28 12 21a20 20 0 0 1 40 0c0 7-4 15-20 33Z" fill="${G}" stroke="none"/>${bike('translate(19 13) scale(.19)',8).replace(new RegExp(K,'g'),'#fff')}`,
 flag:`<path d="M20 8v44"/><path d="M20 10h30l-7 10 7 10H20Z" fill="${G}" stroke="none"/><ellipse cx="20" cy="52" rx="12" ry="3"/>`,
 clock:`${bike('translate(2 22) scale(.34)',5)}<circle cx="46" cy="14" r="11" fill="#fff"/><path d="M46 8v6l4 3"/>`,
 ret:`${bike('translate(0 24) scale(.27)',5)}<rect x="44" y="24" width="16" height="30" rx="3"/><circle cx="46" cy="12" r="10" fill="${G}" stroke="none"/><path d="m41 12 4 4 7-8" stroke="#fff" stroke-width="2.5"/>`};
/* 3단계 아래: 이용 중 안전수칙 (자전거 QR 대여 안전 가이드 시안) */
const sfIcon=k=>`<img src="${k}" alt="" width="72" height="72" loading="lazy">`;
const safety={h:'이용 중 안전수칙',sub:'출발 전부터 잠시 멈출 때까지, 꼭 확인해 주세요.',
 groups:[
  {n:'01',t:'출발 전 확인',ic:'img/icon_step3_1.png',l:['브레이크가 정상적으로 작동하는지 확인하세요.','타이어 상태와 안장 높이를 확인하세요.','안전모를 착용하고 끈을 조절하세요.','음주 후에는 자전거를 이용하지 마세요.']},
  {n:'02',t:'주행 중 주의',ic:'img/icon_step3_2.png',l:['휴대폰과 이어폰 사용을 피하고 전방을 살피세요.','신호를 지키고 주변 사람과 안전거리를 유지하세요.','급회전과 급제동을 피하고 천천히 주행하세요.','횡단보도에서는 자전거에서 내려 끌고 이동하세요.']},
  {n:'03',t:'잠시 멈출 때',ic:'img/icon_step3_3.png',l:['지도 확인과 통화는 안전한 곳에 멈춘 뒤 하세요.','보행자의 통행을 막지 않는 곳에 세우세요.','이상이 느껴지면 이용을 멈추고 고객센터에 문의하세요.']}],
};
const gSafety=()=>`<div class="g-extra sf"><h3>${safety.h}</h3><p class="sf-sub">${safety.sub}</p>
  ${safety.groups.map(g=>`<div class="sf-card"><div class="sf-l">${sfIcon(g.ic)}<div><em>${g.n}</em><b>${g.t}</b></div></div>
   <div class="sf-r"><ul>${g.l.map(x=>typeof x==='string'?`<li>${x}</li>`:`<li class="sf-red">${x.t}</li>`).join('')}</ul>${g.warn?`<p class="sf-warn">${g.warn}</p>`:''}</div></div>`).join('')}</div>`;
const icoImg={ticket:'img/icon_step1_1.png',cal:'img/icon_step1_2.png'};
const icoSvg=k=>(icoImg[k]||k.includes('/'))?`<img src="${icoImg[k]||k}" alt="" width="64" height="64" loading="lazy">`:`<svg viewBox="0 0 64 60" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[k]}</svg>`;
const guideExtra=[
 {h:'어떤 이용권을 고를까요?',cards:[['ticket','일일권','하루 이용할 때'],['cal','정기권','여러 날 이용할 때']],link:['종류와 요금 자세히 보기','#pass']},
 {h:'지도에서 이것만 확인하세요',cards:[['img/icon_step2_1.png','대여 가능한 자전거','수량을 확인하고 출발하세요'],['img/icon_step2_2.png','반납할 대여소','목적지 주변도 미리 확인하세요']],link:['가까운 대여소 찾아보기','#stations']},
 {safety:true},
 {h:'임시잠금과 반납은 달라요',cards:[['img/icon_step4_1.png','임시잠금','이용 중 잠시 멈춤','이용시간 계속'],['img/icon_step4_2.png','반납','대여소에서 이용 종료','완료 알림 확인',1]]}];
const gExtra=(i)=>{const e=guideExtra[i];if(e.safety)return gSafety();
  return `<div class="g-extra"><h3>${e.h}</h3><div class="g-cards">${e.cards.map(([k,t,s,tag,on])=>`<div class="g-card">${icoSvg(k)}<div><b>${t}</b><span>${s}</span>${tag?`<em${on?' class="on"':''}>${tag}</em>`:''}</div></div>`).join('')}</div>${e.link?`<a class="g-more" href="${e.link[1]}">${e.link[0]} →</a>`:''}</div>`};
const sceneAlt=['이용권 선택 화면','지도에서 대여소와 대여 가능 수량 확인','자전거 뒷바퀴 QR코드를 휴대폰으로 스캔','잠금장치를 내린 뒤 휴대폰에서 반납 완료 확인'];
const guideDetail=i=>{
  const d=guideData[i],st=steps[i];
  const acts=d.acts.map(([t,h],k)=>{const nx=t.startsWith('다음');return `<a class="btn${k||d.acts.length<2?'':' ghost'}${nx?' next':''}" href="${h}">${t}${nx?' <span aria-hidden="true">→</span>':''}</a>`}).join('');
  return `<article class="g-detail t${i}"><div class="g-scene img"><img src="img/guide_step${i+1}.png" alt="${st[0]} 안내 그림: ${sceneAlt[i]}" width="1448" height="1086"${i?' loading="lazy"':''}></div>
    <div class="g-body"><span class="g-pill">STEP 0${i+1}</span><h3>${d.title}</h3><p class="g-intro">${d.intro}</p>
    ${gList(d.list)}
    ${d.box?`<div class="g-box ${d.box.kind}"><b>${d.box.b}</b><span>${d.box.t}</span></div>`:''}
    ${d.note?`<p class="g-note">${d.note}</p>`:''}
    ${d.fold?`<details class="g-fold"><summary>${d.fold.q}</summary><p>${d.fold.a}</p></details>`:''}
    ${acts?`<div class="actions g-acts">${acts}</div>`:''}</div></article>
  ${gExtra(i)}
  ${d.lock?`<div class="g-lock"><small>별도 안내</small><h3>${lockInfo.title}</h3><p>${lockInfo.intro}</p>${gList(lockInfo.list)}<div class="g-box warn"><b>${lockInfo.b}</b>${lockInfo.t?`<span>${lockInfo.t}</span>`:''}</div></div>`:''}`;
};
const icon=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${d}"/></svg>`;

/* 브랜드 스토리: 홈과 #brand 에서 같은 장면을 사용합니다. */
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
/* 홈 브랜드 스토리: 카드를 한 번 복제해 끊김 없이 흐르는 자동 롤링.
   마우스·터치로 잡고 끌 수 있고, 놓으면 관성으로 조금 더 흐른 뒤 다시 자동으로 흐릅니다. (동작 줄이기 설정이면 CSS 가로 스크롤만 사용) */
(function(){
  const t=document.querySelector('.hs-track'),view=t&&t.parentElement;
  if(!t)return;
  [...t.children].forEach(li=>{const c=li.cloneNode(true);c.setAttribute('aria-hidden','true');t.appendChild(c)});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  t.style.animation='none';
  let x=0,half=0,vel=0,last=0,dragging=false,hover=false,visible=true,sx=0,sPos=0,lx=0,lt=0;
  const measure=()=>{half=t.scrollWidth/2};
  measure();addEventListener('resize',measure);addEventListener('load',measure);
  const wrap=v=>half?((v%half)+half)%half:v;
  const draw=()=>{t.style.transform=`translate3d(${-x}px,0,0)`};
  const SECONDS=45; // 한 바퀴 시간 (예전 CSS 애니메이션과 같은 속도)
  function frame(ts){
    const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;
    if(visible&&!dragging){
      if(Math.abs(vel)>8){x=wrap(x+vel*dt);vel*=Math.pow(.005,dt)} // 놓은 뒤 관성: 1초에 약 99.5% 감속
      else{vel=0;if(!hover&&half)x=wrap(x+half/SECONDS*dt)}
      draw();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  view.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0)return;
    dragging=true;vel=0;sx=e.clientX;sPos=x;lx=e.clientX;lt=performance.now();
    view.classList.add('drag');try{view.setPointerCapture(e.pointerId)}catch(_){}
  });
  view.addEventListener('pointermove',e=>{
    if(!dragging)return;
    x=wrap(sPos-(e.clientX-sx));draw();
    const now=performance.now(),dt=(now-lt)/1000;
    if(dt>0){vel=.7*vel+.3*(-(e.clientX-lx)/dt)} // 잡고 끈 속도(오른쪽으로 끌면 x는 줄어듦)
    lx=e.clientX;lt=now;
  });
  const end=e=>{
    if(!dragging)return;dragging=false;view.classList.remove('drag');
    if(performance.now()-lt>80)vel=0; // 멈춘 채로 놓으면 관성 없음
    vel=Math.max(-2000,Math.min(2000,vel));
  };
  view.addEventListener('pointerup',end);view.addEventListener('pointercancel',end);
  view.addEventListener('mouseenter',()=>hover=true);view.addEventListener('mouseleave',()=>hover=false);
  view.addEventListener('dragstart',e=>e.preventDefault());
  if('IntersectionObserver' in window)new IntersectionObserver(es=>visible=es[0].isIntersecting).observe(view);
})();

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
  const gnb=header.offsetHeight; // 상단에 고정된 GNB 아래에 장면을 맞춥니다.
  const top=el=>Math.round(el.getBoundingClientRect().top+window.scrollY)-gnb;
  const points=panels.map(top);
  const end=top(panels[panels.length-1])+panels[panels.length-1].offsetHeight;
  points.push(end);
  const y=window.scrollY,first=points[0],last=end,near=window.innerHeight*.7;
  let target;
  if(dir>0){
    if(y<first-5)target=first-y<near?first:undefined;      // 위에서 스토리로 진입
    else if(y<last-5)target=points.find(p=>p>y+5);
  }else{
    if(y>last+5)target=y-last<near?points[points.length-2]:undefined; // 아래에서 되돌아올 때
    else if(y>first+5)target=[...points].reverse().find(p=>p<y-5);
  }
  if(target===undefined||Math.abs(target-y)>window.innerHeight+20)return null; /* 그 밖의 구간은 기본 스크롤 */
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
/* 이용 방법 단계 메뉴를 헤더 바로 아래에 붙이기 위한 실제 높이(--hh 헤더, --gs 단계 메뉴) */
const syncVars=()=>{const r=document.documentElement.style,st=document.querySelector('.gd-steps');r.setProperty('--hh',header.offsetHeight+'px');r.setProperty('--gs',(st?st.offsetHeight:0)+'px')};
if('ResizeObserver' in window)new ResizeObserver(syncVars).observe(header);
addEventListener('resize',syncVars);syncVars();
if('scrollRestoration' in history)history.scrollRestoration='manual';
document.addEventListener('click',e=>{ // 이미 홈일 때 로고를 누르면 맨 위로
  if(e.target.closest('a[href="#home"]')&&!viewHome.hidden)window.scrollTo({top:0,behavior:behavior()});
});

let lastK=null;
function render(){
  const y0=scrollY;
  destroyStations();
  closePay();
  let [k,v]=location.hash.slice(1).split('/');
  if((k==='login'||k==='signup')&&loggedIn){location.replace('#mypage');return}
  if(!pages[k]&&!['mypage','login','signup'].includes(k))k='home';
  nav.className='';menu.setAttribute('aria-expanded',false);
  nav.innerHTML='<div class="nav-user"><p class="um-name" hidden></p><a class="um my-link" href="#mypage" hidden></a><button type="button" class="um login"></button></div>'+Object.entries(pages).map(([id,n])=>`<a class="${id===k?'on':''}" ${id===k?'aria-current="page"':''} href="#${id}">${n}</a>`).join('');drawLogin();
  const i=[0,1,2,3].includes(+v)&&v!==undefined&&v!==''?+v:0;
  if(k==='guide'&&lastK==='guide'&&page.querySelector('.g-flow')){goStep(i,true);return}
  viewHome.hidden=k!=='home';viewBrand.hidden=k!=='brand';page.hidden=k==='home'||k==='brand';
  initStory(k==='brand'?viewBrand:null);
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
    bindCourses(page);
  }else{
    const body={
      guide:`<p class="gd-lead">이용권 준비부터 반납까지, 4단계로 알아보세요.</p>${guideNav(i)}<div class="g-flow">${[0,1,2,3].map(n=>`<div class="g-step" id="step-${n}" data-i="${n}">${guideDetail(n)}</div>`).join('')}</div>`,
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
      help:`${faqHtml()}<p>문제가 해결되지 않으면 공식 사이트의 고객센터를 이용하세요.</p>`}[k];
    const n=Object.keys(pages).indexOf(k)+1;
    page.innerHTML=`<section${k==='guide'?' class="guide-sec"':''}><small>SEOUL BIKE　/　0${n}</small><h2>${pages[k]}</h2>${body}</section>`;
    if(k==='help')bindFaq();
    if(k==='pass'){ // 홈의 추천 영역을 그대로 복사해 사용
      const box=document.querySelector('#pass-rec');
      const copy=document.querySelector('#rec .rec-wrap').cloneNode(true);
      copy.classList.remove('rv','in');copy.querySelectorAll('.rv').forEach(el=>el.classList.remove('rv','in')); // 홈의 스크롤 모션 클래스(투명)가 복사돼 비어 보이던 문제
      box.appendChild(copy);
      bindRec(box);
      revealPass();
    }
  }
  if(k==='guide'){
    syncVars();spyCur=i;revealGuide();
    if(i)goStep(i,false);else scrollTo(0,0); // 처음 진입: 맨 위(제목과 전체 단계 메뉴), 특정 단계 주소면 그 단계로
  }
  else if(k==='home'&&v==='rec')document.querySelector('#rec').scrollIntoView();
  else scrollTo(0,0);
  if(k==='pass'&&goPay){
    const card=document.querySelector('#pass-rec .rec-result');
    card.scrollIntoView({block:'start'});
    card.querySelector('[data-pay="buy"]').focus({preventScroll:true});
  }
  goPay=false;
  lastK=k;
}
/* 이용 방법: 4단계가 한 페이지에 이어서 나옵니다. 스크롤하면 위쪽 단계 메뉴의 현재 단계가 따라 바뀌고,
   단계 메뉴·'다음' 버튼을 누르면 해당 단계로 부드럽게 이동합니다. */
/* 이용 방법: 내용이 화면에 들어올 때 아래에서 위로, 시간차를 두고 올라옵니다. (홈과 같은 .rv 모션) */
let guideIO=null;
function revealGuide(){ revealIn('.g-flow .g-scene,.g-flow .g-body>*,.g-flow .g-do li,.g-flow .g-extra>h3,.g-flow .sf-sub,.g-flow .g-card,.g-flow .sf-card,.g-flow .g-extra>a,.g-flow .g-lock>*'); }
function revealPass(){ revealIn('#view-page .pass-title,#view-page section>p,#view-page #pass-rec,#view-page .two article,#view-page .pass-block,#view-page .pass-src'); }
function revealIn(sel){
  if(reduceMotion.matches||!('IntersectionObserver' in window))return;
  if(!guideIO)guideIO=new IntersectionObserver(es=>{
    const vis=es.filter(e=>e.isIntersecting).map(e=>e.target)
      .sort((a,b)=>a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
    vis.forEach((el,n)=>{
      el.style.setProperty('--d',Math.min(n,6)*.1+'s');
      el.classList.add('in');
      guideIO.unobserve(el);
      setTimeout(()=>el.style.removeProperty('--d'),1600);
    });
  },{threshold:.1,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll(sel)
    .forEach(el=>{
      if(el.classList.contains('rv'))return;
      if(el.matches('ol'))return; // 목록은 항목별로 따로 올라오게 둡니다.
      el.classList.add('rv');guideIO.observe(el);
    });
}
let spyLock=0,spyCur=-1,spyTick=false;
function setStep(i){
  spyCur=i;
  document.querySelector('.gd-steps')?.style.setProperty('--si',i);
  document.querySelectorAll('.gd-steps a').forEach((a,n)=>n===i?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'));
}
function goStep(i,smooth){
  const t=document.getElementById('step-'+i);
  if(!t)return;
  spyLock=Date.now()+(smooth&&!reduceMotion.matches?900:200);
  setStep(i);
  t.scrollIntoView({behavior:smooth?behavior():'instant',block:'start'});
}
function spy(){
  spyTick=false;
  const steps_=[...document.querySelectorAll('.g-step')];
  if(!steps_.length||page.hidden||Date.now()<spyLock)return;
  const line=header.offsetHeight+(document.querySelector('.gd-steps')?.offsetHeight||0)+Math.min(220,innerHeight*.25);
  let c=0;steps_.forEach((el,n)=>{if(el.getBoundingClientRect().top<=line)c=n});
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)c=steps_.length-1; // 맨 아래면 마지막 단계
  if(c!==spyCur){setStep(c);history.replaceState(null,'','#guide/'+c)}
}
addEventListener('scroll',()=>{if(!spyTick){spyTick=true;requestAnimationFrame(spy)}},{passive:true});
/* 홈: 이용 방식에 맞는 이용권·경로 추천 (요금은 2026.12.21 확인 기준, 경로는 시안용 예시) */
const passPrice={day:[1000,2000,3000],7:[3000,4000],30:[5000,7000],365:[30000,40000]};
const useTypes={
  short:{pass:'day',hour:1,why:'한 번 60분 이내로 이동한다면 일일권이면 충분해요.',routes:[13,11,8,2,0,19]},
  leisure:{pass:'day',hour:2,why:'중간 반납 없이 탈 시간에 맞춰 일일권 시간을 고르세요.',routes:[5,3,4,16,15,18]},
  week:{pass:7,hour:1,why:'일주일에 여러 날 탄다면 7일 정기권과 일일권 가격을 비교해 보세요.',routes:[1,19,17,18,9,0]},
  commute:{pass:30,hour:1,why:'한 달 동안 반복해서 탄다면 30일 정기권이 어울려요.',routes:[17,12,1,19,0]},
  long:{pass:365,hour:1,why:'일 년 내내 생활 교통수단으로 탄다면 365일 정기권이 어울려요.',routes:[14,6,10,3,5]}
};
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
  /* 선택한 시간에 알맞은 경로: 반납 여유를 뺀 시간 안에서 시간의 45% 이상을 달리는 코스를 우선하고,
     같은 조건이면 이용 방식에 맞춰 골라 둔 코스(t.routes)를 먼저 보여 줍니다. 시간을 바꾸면 경로도 달라집니다. */
  const pref=i=>{const k=t.routes.indexOf(i);return k<0?99:k};
  const fit=courses.map((c,i)=>i).filter(i=>courses[i].min<=limit);
  const lo=limit*.45;
  const inRange=fit.filter(i=>courses[i].min>=lo).sort((a,b)=>pref(a)-pref(b)||courses[b].min-courses[a].min);
  const below=fit.filter(i=>courses[i].min<lo).sort((a,b)=>courses[b].min-courses[a].min||pref(a)-pref(b));
  const ids=[...inRange,...below];
  const name=(isDay?'일일권':`정기권 ${t.pass}일`)+` · 1회 ${hour}시간`;
  const same=isDay?'':`<p>같은 ${hour}시간 일일권(${won(passPrice.day[hour-1])})과 비교하면 ${t.pass}일 중 ${+(passPrice[t.pass][hour-1]/passPrice.day[hour-1]).toFixed(1)}일 넘게 탈 때 정기권이 더 저렴해요.</p>`;
  const warn=isDay?'':'<p class="rec-warn">정기권에는 3시간권이 없어요. 3시간을 이어 타려면 일일권을 선택하세요.</p>';
  const price=won(passPrice[t.pass][hour-1]);
  const pay=root.id==='pass-rec'?`<div class="pay-btns"><button type="button" class="btn yellow" data-pay="buy">${price} 결제하기</button><button type="button" class="btn pay-gift" data-pay="gift">이용권 선물하기</button></div><p class="pay-note">시안 화면이며 실제 결제되지 않습니다.</p>`:'';
  const goBtn=root.id==='pass-rec'?'':`<div class="pay-btns"><button type="button" class="btn go-pay">이 이용권 결제하러 가기 →</button></div>`;
  if(root.id!=='pass-rec'){ // 홈: 핵심만 보여 주고 자세한 내용은 이용권·코스 페이지에서 확인
    const r0=ids[0];
    root.querySelector('.rec-result').innerHTML=`<span class="kicker">추천 이용권</span><h3>${name}</h3><b class="rec-price">${price}</b><p>${t.why}</p>
    <div class="rec-links"><a class="btn yellow" href="#pass">이용권 자세히 보기</a>${r0!==undefined?`<a class="btn rec-ghost" href="#course/${r0}">추천 경로 보기</a>`:''}</div>`;
    return;
  }
  root.querySelector('.rec-result').innerHTML=`<span class="kicker">추천 이용권</span><h3>${name}</h3><b class="rec-price">${price}</b>${pay}
    <p>${t.why}</p>${same}<p>${isDay?'첫 대여부터 24시간':`${t.pass}일`} 동안, 매번 ${hour}시간 이내에 반납하면 다시 빌릴 수 있어요. 초과하면 5분당 200원이 추가됩니다.</p>${warn}${goBtn}`;
  // 추천 경로는 오른쪽 카드 밖, 추천 영역 아래에 카드로 보여 줍니다.
  let sec=root.querySelector('.rec-routes-sec');
  if(!sec){sec=document.createElement('div');sec.className='rec-routes-sec';root.appendChild(sec)}
  sec.innerHTML=`<h3 class="pass-title">${hour}시간 안에 달리기 좋은 경로 <small>(예시)</small></h3><div class="rr-grid">${ids.slice(0,3).map(i=>courseCard(courses[i],i)).join('')}</div>`;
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
    <label class="pay-field">받는 사람 전화번호<input type="tel" name="phone" inputmode="numeric" maxlength="13" placeholder="010-0000-0000" pattern="01[0-9]-[0-9]{3,4}-[0-9]{4}" title="휴대폰 번호를 010-0000-0000 형식으로 입력해 주세요." autocomplete="off" required></label>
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
  const ph=d.querySelector('[name=phone]');
  if(ph)ph.addEventListener('input',()=>{ // 숫자만 남기고 010-1234-5678 형태로 자동 하이픈
    const n=ph.value.replace(/\D/g,'').slice(0,11);
    ph.value=n.length>7?`${n.slice(0,3)}-${n.slice(3,n.length-4)}-${n.slice(-4)}`:n.length>3?`${n.slice(0,3)}-${n.slice(3)}`:n;
  });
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

document.addEventListener('click',e=>{const b=e.target.closest('[data-rail]');if(b){railGo(railCur()+ +b.dataset.rail)}});
onhashchange=render;render();


/* 처음이세요?: 스크롤에 따라 가운데 선이 채워지고, 각 단계가 서서히 올라오며 나타납니다. */
(function(){
  const tl=document.querySelector('#tl');
  if(!tl)return;
  const fill=tl.querySelector('.tl-fill'),steps=[...tl.querySelectorAll('.tl-step')];
  function update(){
    if(!tl.offsetHeight)return;
    const r=tl.getBoundingClientRect(),y=innerHeight*.5; // 화면 가운데 높이까지 채움
    const h=Math.min(r.height,Math.max(0,y-r.top));
    fill.style.height=h+'px';
    steps.forEach(s=>{
      const d=s.querySelector('.tl-dot').getBoundingClientRect();
      s.classList.toggle('on',d.top+d.height/2<=y);
    });
  }
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -30% 0px',threshold:.2});
    steps.forEach(s=>io.observe(s));
  }else steps.forEach(s=>s.classList.add('in'));
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',update);
  update();
})();


/* 히어로 패럴랙스: 스크롤하면 사진이 글씨보다 조금 늦게 따라 올라옵니다. (확대 여백 안에서만 이동) */
(function(){
  const pic=document.querySelector('.hero-pic');
  if(!pic||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let tick=false;
  const update=()=>{tick=false;if(viewHome.hidden)return;const y=window.scrollY;if(y>1200)return;pic.style.transform=`translate3d(0,${Math.min(20,y*.07).toFixed(1)}px,0)`};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(update)}},{passive:true});
})();


/* 히어로 영상: "동작 줄이기" 설정이면 자동 재생하지 않고 첫 화면(포스터)만 보여 줍니다. */
(function(){
  const v=document.querySelector('.hero-video');
  if(!v)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause()}
  else v.play&&v.play().catch(()=>{}); // 자동 재생이 막힌 환경에서는 포스터가 그대로 보입니다.
})();

/* 홈 스크롤 모션: 화면에 들어오는 요소가 시간차를 두고 아래에서 위로 올라오며 나타납니다. */
(function(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!('IntersectionObserver' in window))return;
  const targets=document.querySelectorAll([
    '#view-home section .sec-h','#view-home .near-search','#view-home .near-wrap',
    '#view-home .rec-form','#view-home .rec-result','#view-home .row','#view-home .rail-nav','#view-home .rail',
    '#view-home .hs-head','#view-home .hs-view','#view-home .hs-more',
    '#view-home .faq-wrap .side','#view-home .faq-wrap details','#view-home .cta .l','#view-home .cta .r'
  ].join(','));
  const io=new IntersectionObserver(es=>{
    const vis=es.filter(e=>e.isIntersecting).map(e=>e.target)
      .sort((a,b)=>a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
    vis.forEach((el,i)=>{ // 같은 순간에 보이는 요소끼리 0.12초씩 차이를 둡니다.
      el.style.setProperty('--d',Math.min(i,5)*.12+'s');
      el.classList.add('in');
      io.unobserve(el);
      setTimeout(()=>el.style.removeProperty('--d'),1600); // 이후 호버 등 전환에 지연이 남지 않게
    });
  },{threshold:.12,rootMargin:'0px 0px -8% 0px'});
  targets.forEach(el=>{el.classList.add('rv');io.observe(el)});
})();

/* GNB: 아래로 스크롤하면 높이를 낮춥니다. 맨 위 근처로 돌아오면 원래대로 (경계에서 깜빡이지 않게 값에 여유를 둠). */
(function(){
  const h=document.querySelector('header');
  if(!h)return;
  const upd=()=>{const y=scrollY;if(y>60)h.classList.add('slim');else if(y<20)h.classList.remove('slim')};
  addEventListener('scroll',upd,{passive:true});upd();
})();


/* 코스 상세의 "출발할 대여소 찾기": 출발 대여소가 선택된 상태로 대여소 지도를 엽니다. */
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-open-station]');
  if(a&&stationById.has(+a.dataset.openStation))openStationId=+a.dataset.openStation;
});

/* 홈 자주 묻는 질문: 답변이 스르륵 열리고 닫힙니다. (동작 줄이기 설정에서는 바로 열림) */
document.querySelectorAll('#view-home .faq-wrap details').forEach(d=>{
  const q=d.querySelector('summary');
  let anim=null,opening=false;
  q.addEventListener('click',e=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    e.preventDefault();
    const from=d.offsetHeight; // 움직이는 중에 다시 누르면 지금 높이에서 이어감
    const open=anim?!opening:!d.open;
    anim?.cancel();
    opening=open;d.open=true;
    const full=d.offsetHeight;
    const cs=getComputedStyle(d);
    const closed=q.offsetHeight+['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth'].reduce((n,k)=>n+parseFloat(cs[k]),0);
    d.style.overflow='hidden';
    anim=d.animate({height:[from+'px',(open?full:closed)+'px']},{duration:320,easing:'ease'});
    anim.onfinish=()=>{anim=null;d.open=open;d.style.overflow=''};
  });
});
