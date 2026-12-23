/* 대여소 찾기: 전체 화면 지도 (Leaflet + OpenStreetMap)
   대여소 위치는 js/station-data.js (2026년 6월 기준), 자전거 수는 예시 값입니다. */
const stationList = stationData.map(([id, name, gu, lat, lng, count]) => ({ id, name, gu, count, pos: [lat, lng] }));
const stationById = new Map(stationList.map(s => [s.id, s]));
// courses(js/main.js) 순서와 같은 출발 대여소 번호 (코스 데이터의 출발지 앞 숫자)
const courseStarts = SISUL_COURSES.map(c => +(c.start.match(/^\d+/) || [0])[0]);
const LIST_MAX = 50;    // 목록에 보여 줄 가까운 대여소 수
const MARKER_MAX = 150; // 지도에 한 번에 그릴 핀 수
const DEFAULT_POS = [37.5251, 126.9280]; // 위치를 알 수 없을 때의 기준: 여의도

/* 위치 사용 확인: 현재 위치를 쓸 때마다 먼저 이 창으로 물어봅니다.
   (브라우저 자체의 위치 권한 창은 브라우저가 기억하므로, 사이트에서 매번 한 번 더 확인합니다.) */
let locAsk = null;
function askLocation() {
  if (locAsk) return locAsk;
  locAsk = new Promise(resolve => {
    const dlg = document.createElement('dialog');
    dlg.className = 'pay-dialog loc-dialog';
    dlg.setAttribute('aria-labelledby', 'loc-title');
    dlg.innerHTML = `<h3 id="loc-title">내 위치를 사용할까요?</h3>
      <p>가까운 대여소를 보여 드리기 위해 현재 위치를 한 번 확인해요. 이 사이트는 위치를 저장하지 않아요.</p>
      <div class="loc-btns"><button type="button" class="btn ghost" data-loc="no">허용 안 함</button><button type="button" class="btn" data-loc="yes">허용</button></div>`;
    let done = false;
    const finish = ok => {
      if (done) return;
      done = true;
      removeEventListener('hashchange', away);
      if (dlg.open) dlg.close();
      dlg.remove();
      locAsk = null;
      resolve(ok);
    };
    const away = () => finish(false); // 다른 화면으로 이동하면 닫습니다.
    dlg.addEventListener('click', e => {
      const b = e.target.closest('[data-loc]');
      if (b) finish(b.dataset.loc === 'yes');
    });
    dlg.addEventListener('cancel', e => { e.preventDefault(); finish(false); }); // Esc
    addEventListener('hashchange', away);
    document.body.appendChild(dlg);
    dlg.showModal();
    dlg.querySelector('[data-loc="yes"]').focus();
  });
  return locAsk;
}

const LEAFLET = 'https://unpkg.com/leaflet@1.9.4/dist/';
let leafletLoading = null;
function loadLeaflet() {
  if (window.L) return Promise.resolve();
  if (leafletLoading) return leafletLoading;
  leafletLoading = new Promise((resolve, reject) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = LEAFLET + 'leaflet.css';
    css.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
    css.crossOrigin = '';
    const js = document.createElement('script');
    js.src = LEAFLET + 'leaflet.js';
    js.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
    js.crossOrigin = '';
    js.onload = resolve;
    js.onerror = () => { leafletLoading = null; js.remove(); css.remove(); reject(new Error('map load failed')); };
    document.head.append(css, js);
  });
  return leafletLoading;
}

/* 지도 만들기 + 상태 표시 (불러오는 중 / 불러오지 못함 + 다시 시도).
   box: 지도를 그릴 곳, host: 상태 안내를 얹을 곳. onReady(map) 은 지도가 만들어질 때, onReady(null) 은 다시 시도 전에 부릅니다. */
const MAP_TIMEOUT = 12000;
function mountMap({ box, host, options, center, zoom, onReady, onFail }) {
  const status = document.createElement('div');
  status.className = 'map-status';
  status.setAttribute('role', 'status');
  host.appendChild(status);
  let map = null, timer = 0, attempt = 0;

  const show = failed => {
    status.hidden = false;
    status.innerHTML = failed
      ? '<p>지도를 불러오지 못했습니다.</p><button type="button" class="btn">다시 시도</button>'
      : '<i aria-hidden="true"></i><p>대여소 지도를 불러오는 중입니다.</p>';
    if (failed) status.querySelector('button').onclick = start;
  };
  const fail = () => {
    clearTimeout(timer);
    show(true);
    if (onFail) onFail();
  };

  function start() {
    const current = ++attempt;
    clearTimeout(timer);
    if (map) { map.remove(); map = null; onReady(null); }
    show(false);
    timer = setTimeout(() => { leafletLoading = null; fail(); }, MAP_TIMEOUT);
    loadLeaflet().then(() => {
      if (current !== attempt || !box.isConnected) return; // 다시 시도했거나 다른 화면으로 이동
      map = L.map(box, options).setView(center(), zoom);
      let loaded = 0;
      const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
      });
      const settle = () => {
        if (current !== attempt) return;
        tiles.off('load', settle);
        if (!loaded) return fail(); // 지도 조각을 하나도 받지 못함
        clearTimeout(timer);
        status.hidden = true;
      };
      tiles.on('tileload', () => { loaded++; });
      tiles.on('load', settle);
      clearTimeout(timer);
      timer = setTimeout(settle, MAP_TIMEOUT);
      tiles.addTo(map);
      onReady(map);
    }).catch(() => { if (current === attempt) fail(); });
  }

  start();
  return { stop() { attempt++; clearTimeout(timer); } };
}

const svgIcon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

function stationsHtml() {
  const routes = courses.map((c, i) => `
    <article class="route-card">
      ${artImg(c, i)}
      <span class="kicker">${c.tag}</span>
      <h3>${c.t}</h3>
      <p>${c.dist} · ${c.time}</p>
      ${metaChips(c)}
      <div class="route-btns">
        <button type="button" data-start="${i}"${stationById.has(courseStarts[i]) ? '' : ' disabled title="출발 대여소 위치 정보가 없어요"'}>지도에서 출발점 보기</button>
        <a href="#course/${i}">코스 읽기 →</a>
      </div>
    </article>`).join('');
  return `
  <h2 class="sr-only">대여소 찾기</h2>
  <div class="map-app">
    <div id="map" class="map-canvas" role="application" aria-label="대여소 지도"></div>

    <div class="map-rail" role="toolbar" aria-label="지도 메뉴">
      <button type="button" class="on" data-filter="all" aria-pressed="true">${svgIcon('M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5')}<span>대여소</span></button>
      <button type="button" data-filter="bike" aria-pressed="false">${svgIcon('M5.5 20a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM18.5 20a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM5.5 16.5 9 9h6l3.5 7.5M9 9l3 7.5h-6.5M14 6h3')}<span>대여 가능</span></button>
      <button type="button" data-filter="fav" aria-pressed="false">${svgIcon('M12 3l2.800 5.700 6.200.900-4.500 4.400 1.100 6.200L12 17.300l-5.600 2.900 1.100-6.200L3 9.600l6.200-.900Z')}<span>즐겨찾기</span></button>
      <a href="#course">${svgIcon('M4 20C4 10 20 14 20 4M4 20h.010M20 4h.010')}<span>코스</span></a>
      <a href="#pass">${svgIcon('M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4ZM15 6v12')}<span>이용권</span></a>
    </div>

    <aside class="map-wing">
      <button type="button" class="sheet-handle" aria-label="대여소 목록 크게 보기"><i></i></button>
      <form class="map-search" role="search">
        ${svgIcon('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM21 21l-5-5')}
        <input type="search" aria-label="대여소 검색" placeholder="대여소 이름, 자치구 검색" autocomplete="off">
      </form>
      <p class="map-base" aria-live="polite">여의도 기준 · 가까운 순</p>
      <ul class="map-list"></ul>
      <p class="map-note">대여소 위치는 2026년 6월 기준, 자전거 수는 예시입니다.</p>
    </aside>
    <button type="button" class="wing-toggle" aria-expanded="true" aria-label="대여소 목록 접기">‹</button>

    <button type="button" class="map-locate" aria-label="현재 위치 찾기" title="현재 위치">${svgIcon('M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM12 2v3M12 19v3M2 12h3M19 12h3M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z')}</button>
  </div>

  <section class="routes">
    <div class="row"><h2>추천 경로</h2><a href="#course">전체 코스 보기 →</a></div>
    <div class="route-grid">${routes}</div>
  </section>`;
}

let stationMap = null;
let openStationId = null; // 홈에서 고른 대여소를 전체 지도에서 이어서 보여 줍니다.
let stationMount = null;
function destroyStations() {
  if (stationMount) { stationMount.stop(); stationMount = null; }
  if (stationMap) { stationMap.remove(); stationMap = null; }
}

function initStations(root) {
  const app = root.querySelector('.map-app');
  const list = app.querySelector('.map-list');
  const input = app.querySelector('input');
  const base = app.querySelector('.map-base');
  const locate = app.querySelector('.map-locate');

  let origin = DEFAULT_POS, filter = 'all', picked = null, markers = [], me = null, hasLoc = false;
  let favs = [];
  try { favs = JSON.parse(localStorage.getItem('favStations')) || []; } catch (e) { /* 저장소를 못 쓰면 이번 방문에만 유지 */ }

  const distance = (a, b) => {
    const rad = Math.PI / 180;
    const x = (b[1] - a[1]) * rad * Math.cos((a[0] + b[0]) * rad / 2);
    const y = (b[0] - a[0]) * rad;
    return Math.sqrt(x * x + y * y) * 6371000;
  };
  const distText = m => m < 1000 ? `${Math.round(m / 10) * 10}m` : `${(m / 1000).toFixed(1)}km`;

  function visible() {
    const q = input.value.trim();
    return stationList
      .filter(s => s.name.includes(q) || s.gu.includes(q))
      .filter(s => filter !== 'bike' || s.count > 0)
      .filter(s => filter !== 'fav' || favs.includes(s.id))
      .map(s => ({ ...s, d: distance(origin, s.pos) }))
      .sort((a, b) => a.d - b.d);
  }

  function drawList(items) {
    const shown = items.slice(0, LIST_MAX);
    const chosen = items.find(s => s.id === picked);
    if (chosen && !shown.includes(chosen)) shown.unshift(chosen);
    list.innerHTML = shown.map(s => `
      <li class="${s.id === picked ? 'selected' : ''}">
        <button type="button" class="st" data-st="${s.id}" aria-pressed="${s.id === picked}">
          <b>${s.name}</b>
          <span>${s.gu} · ${distText(s.d)} · ${s.count ? `대여 가능 ${s.count}대` : '<em>대여할 자전거 없음</em>'}</span>
        </button>
        <button type="button" class="fav${favs.includes(s.id) ? ' on' : ''}" data-fav="${s.id}" aria-pressed="${favs.includes(s.id)}" aria-label="${s.name} 즐겨찾기">★</button>
      </li>`).join('');
    if (!items.length) {
      const li = document.createElement('li');
      li.className = 'empty';
      li.textContent = filter === 'fav' && !input.value.trim()
        ? '즐겨찾기한 대여소가 없어요. 별 모양을 눌러 추가하세요.'
        : '일치하는 대여소가 없어요. 대여소 이름이나 자치구로 검색해 보세요.';
      list.appendChild(li);
    } else if (items.length > shown.length) {
      const li = document.createElement('li');
      li.className = 'empty';
      li.textContent = `${items.length.toLocaleString('ko-KR')}곳 중 가까운 ${shown.length}곳을 보여드려요.`;
      list.appendChild(li);
    }
  }

  // 지도에 보이는 범위의 대여소만 화면 중심에서 가까운 순으로 그립니다.
  function drawMarkers(items = visible()) {
    if (!stationMap) return;
    const bounds = stationMap.getBounds().pad(0.1);
    const c = stationMap.getCenter();
    const inView = items
      .filter(s => bounds.contains(s.pos))
      .map(s => [distance([c.lat, c.lng], s.pos), s])
      .sort((a, b) => a[0] - b[0])
      .slice(0, MARKER_MAX)
      .map(x => x[1]);
    markers.forEach(m => m.remove());
    markers = inView.map(s => L.marker(s.pos, {
      title: `${s.name}, ${s.count}대`,
      zIndexOffset: s.id === picked ? 1000 : 0,
      icon: L.divIcon({
        className: 'st-pin-wrap',
        html: `<span class="st-pin${s.count ? '' : ' zero'}${s.id === picked ? ' selected' : ''}"><i>${s.count}</i></span>`,
        iconSize: [40, 48],
        iconAnchor: [20, 46]
      })
    }).addTo(stationMap).on('click', () => pick(s.id)));
  }

  function draw() {
    const items = visible();
    drawList(items);
    drawMarkers(items);
    drawCard();
  }

  /* 대여소 정보 카드: 지도의 핀이나 목록에서 대여소를 고르면 나타납니다.
     반납 가능 자리와 업데이트 시각은 대여소 번호로 만든 예시 값입니다. */
  const card = document.createElement('section');
  card.className = 'st-card';
  card.hidden = true;
  card.setAttribute('aria-label', '대여소 정보');
  list.before(card); // 왼쪽 패널(모바일은 바텀시트) 안, 검색창 아래에 표시
  function drawCard() {
    const s = picked === null ? null : stationById.get(picked);
    card.hidden = !s;
    if (!s) return;
    const dock = 2 + (s.id * 7) % 13;
    const ago = 1 + s.id % 5;
    const route = 'https://www.google.com/maps/dir/?api=1&travelmode=bicycling'
      + (hasLoc ? `&origin=${origin[0]},${origin[1]}` : '') + `&destination=${s.pos[0]},${s.pos[1]}`;
    card.innerHTML = `
      <button type="button" class="st-card-x" aria-label="대여소 정보 닫기">×</button>
      <h3>${s.name}</h3>
      <p class="st-card-gu">${s.gu} · ${hasLoc ? '현재 위치에서' : '기준 위치에서'} <b>${distText(distance(origin, s.pos))}</b></p>
      <dl>
        <div><dt>대여 가능</dt><dd class="${s.count ? '' : 'zero'}">${s.count}<small>대</small></dd></div>
        <div><dt>반납 가능</dt><dd>${dock}<small>자리</small></dd></div>
      </dl>
      <p class="st-card-time"><time>${ago}분 전 업데이트</time> · 예시 데이터</p>
      <a class="btn" href="${route}" target="_blank" rel="noopener">길찾기</a>`;
  }
  card.addEventListener('click', e => {
    if (!e.target.closest('.st-card-x')) return;
    picked = null;
    draw();
  });

  // 왼쪽 패널에 가려지지 않게 지도의 보이는 영역 가운데로 이동
  function moveTo(pos, zoom = 15) {
    if (!stationMap) return;
    const wide = window.innerWidth > 850;
    const open = !app.classList.contains('closed');
    // 모바일은 바텀시트 높이만큼 아래가 가려집니다. (위쪽 메뉴 60px 고려)
    const offset = wide ? [open ? -210 : -36, 0] : [0, (Math.min(sheetHeight(), heights().half) - 60) / 2];
    const point = stationMap.project(pos, zoom).add(offset);
    stationMap.setView(stationMap.unproject(point, zoom), zoom);
  }

  function pick(id) {
    picked = id;
    if (isMobile() && sheetState !== 'half') setSheet('half'); // 지도와 정보 카드가 함께 보이게
    draw();
    moveTo(stationById.get(id).pos, 16);
    const li = list.querySelector('.selected');
    if (li) list.scrollTop = li.offsetTop - list.offsetTop;
  }

  function findMe(byUser) {
    const fail = (msg) => {
      locate.classList.remove('busy');
      base.textContent = msg || (byUser ? '위치를 확인할 수 없어요. 여의도 기준으로 보여드려요.' : '여의도 기준 · 가까운 순');
    };
    if (!navigator.geolocation) return fail();
    locate.classList.add('busy');
    base.textContent = '위치 사용 여부 확인 중…';
    askLocation().then(ok => {
      if (!app.isConnected) return;
      if (!ok) return fail('위치 사용을 허용하지 않아 여의도 기준으로 보여드려요.');
      base.textContent = '현재 위치 확인 중…';
      navigator.geolocation.getCurrentPosition(p => {
        if (!app.isConnected) return;
        locate.classList.remove('busy');
        origin = [p.coords.latitude, p.coords.longitude];
        hasLoc = true;
        base.textContent = '현재 위치 기준 · 가까운 순';
        if (stationMap) {
          if (me) me.remove();
          me = L.marker(origin, { title: '현재 위치', icon: L.divIcon({ className: 'me-pin', iconSize: [18, 18] }) }).addTo(stationMap);
        }
        picked = null;
        draw();
        moveTo(origin);
      }, () => fail(), { enableHighAccuracy: true, timeout: 8000 });
    });
  }

  app.addEventListener('click', e => {
    const fav = e.target.closest('[data-fav]');
    const st = e.target.closest('[data-st]');
    const tab = e.target.closest('[data-filter]');
    if (fav) {
      const id = +fav.dataset.fav;
      favs = favs.includes(id) ? favs.filter(n => n !== id) : [...favs, id];
      try { localStorage.setItem('favStations', JSON.stringify(favs)); } catch (err) { /* 무시 */ }
      draw();
    } else if (st) {
      pick(+st.dataset.st);
    } else if (tab) {
      filter = tab.dataset.filter;
      app.querySelectorAll('[data-filter]').forEach(b => {
        b.classList.toggle('on', b === tab);
        b.setAttribute('aria-pressed', b === tab);
      });
      setWing(true);
      draw();
    }
  });

  /* 모바일 바텀시트: 아래(peek) · 중간(half) · 4/5(full) */
  const wing = app.querySelector('.map-wing');
  const handle = app.querySelector('.sheet-handle');
  const isMobile = () => window.innerWidth <= 850;
  const heights = () => ({ peek: 92, half: Math.round(app.clientHeight * 0.46), full: Math.round(app.clientHeight * 0.8) });
  const sheetHeight = () => wing.offsetHeight;
  let sheetState = 'half';
  function setSheet(state) {
    sheetState = state;
    wing.style.setProperty('--sheet', heights()[state] + 'px');
    handle.setAttribute('aria-label', state === 'full' ? '대여소 목록 작게 보기' : '대여소 목록 크게 보기');
  }

  let drag = null, swiped = false;
  const beginDrag = (y, t, onHandle) => { drag = { y, h: sheetHeight(), lastY: y, t, v: 0, moved: false, onHandle }; };
  const moveDrag = (y, t) => {
    const { peek, full } = heights();
    if (Math.abs(y - drag.y) > 6 && !drag.moved) { drag.moved = true; wing.classList.add('dragging'); }
    if (!drag.moved) return;
    drag.v = (drag.lastY - y) / Math.max(1, t - drag.t); // 위로 당기면 +
    drag.lastY = y;
    drag.t = t;
    wing.style.setProperty('--sheet', Math.min(full, Math.max(peek, drag.h + drag.y - y)) + 'px');
  };
  const endDrag = () => {
    if (!drag) return;
    const d = drag;
    drag = null;
    wing.classList.remove('dragging');
    const order = ['peek', 'half', 'full'];
    const h = heights(), now = sheetHeight();
    if (!d.moved) { // 손잡이를 누르면 한 단계씩
      if (d.onHandle) setSheet(sheetState === 'peek' ? 'half' : sheetState === 'half' ? 'full' : 'half');
      return;
    }
    swiped = true; // 끌기 직후의 클릭은 무시
    setTimeout(() => { swiped = false; }, 80);
    if (Math.abs(d.v) > 0.5) { // 빠르게 튕기면 그 방향의 다음 단계
      const next = d.v > 0 ? order.find(k => h[k] > now) : [...order].reverse().find(k => h[k] < now);
      setSheet(next || (d.v > 0 ? 'full' : 'peek'));
    } else {
      setSheet(order.reduce((a, b) => Math.abs(h[b] - now) < Math.abs(h[a] - now) ? b : a));
    }
  };

  // 손잡이·검색창 주변(터치·마우스)과 목록(마우스) 끌기
  wing.addEventListener('pointerdown', e => {
    if (!isMobile() || e.target.closest('input')) return;
    const inHead = e.target.closest('.sheet-handle, .map-search, .map-base');
    if (!inHead && !(e.pointerType === 'mouse' && e.target.closest('.map-list'))) return;
    if (e.button > 0) return;
    beginDrag(e.clientY, e.timeStamp, !!e.target.closest('.sheet-handle'));
    // 커서가 시트 밖으로 나가도 끌기가 끊기지 않도록 창 전체에서 따라갑니다.
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  });
  function onMove(e) {
    if (drag && !drag.touch) moveDrag(e.clientY, e.timeStamp);
  }
  function onUp() {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    if (drag && !drag.touch) endDrag();
  }
  wing.addEventListener('dragstart', e => e.preventDefault());

  // 목록(터치): 위로 밀면 시트가 커지고, 4/5까지 커진 뒤에는 목록이 스크롤됩니다.
  // 목록 맨 위에서 아래로 당기면 시트가 작아집니다.
  let start = null;
  list.addEventListener('touchstart', e => {
    start = isMobile() && e.touches.length === 1 ? { y: e.touches[0].clientY, top: list.scrollTop } : null;
  }, { passive: true });
  list.addEventListener('touchmove', e => {
    if (!start) return;
    const y = e.touches[0].clientY;
    if (!drag) {
      const up = y < start.y;
      if (Math.abs(y - start.y) < 4) return;
      const take = up ? sheetState !== 'full' : start.top <= 0 && list.scrollTop <= 0;
      if (!take) { start = null; return; }
      beginDrag(start.y, e.timeStamp, false);
      drag.touch = true;
    }
    if (e.cancelable) e.preventDefault();
    moveDrag(y, e.timeStamp);
  }, { passive: false });
  const touchDone = () => { start = null; if (drag && drag.touch) endDrag(); };
  list.addEventListener('touchend', touchDone);
  list.addEventListener('touchcancel', touchDone);
  wing.addEventListener('click', e => {
    if (swiped) { e.stopPropagation(); e.preventDefault(); }
  }, true);
  handle.addEventListener('keydown', e => { // 키보드: 위·아래 화살표, Enter
    const order = ['peek', 'half', 'full'];
    const i = order.indexOf(sheetState);
    if (e.key === 'ArrowUp') setSheet(order[Math.min(2, i + 1)]);
    else if (e.key === 'ArrowDown') setSheet(order[Math.max(0, i - 1)]);
    else if (e.key === 'Enter' || e.key === ' ') setSheet(i === 2 ? 'half' : order[i + 1]);
    else return;
    e.preventDefault();
  });
  input.addEventListener('focus', () => { if (isMobile()) setSheet('full'); });

  const toggle = app.querySelector('.wing-toggle');
  function setWing(open) {
    if (open && isMobile() && sheetState === 'peek') setSheet('half');
    app.classList.toggle('closed', !open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? '대여소 목록 접기' : '대여소 목록 펼치기');
    toggle.textContent = open ? '‹' : '›';
  }
  toggle.onclick = () => setWing(app.classList.contains('closed'));
  locate.onclick = () => findMe(true);
  app.querySelector('.map-search').onsubmit = e => {
    e.preventDefault();
    const first = visible()[0];
    if (first) pick(first.id);
  };
  input.oninput = () => { picked = null; setWing(true); draw(); };

  root.querySelector('.route-grid').addEventListener('click', e => {
    const b = e.target.closest('[data-start]');
    if (!b) return;
    app.scrollIntoView({ behavior: 'smooth' });
    pick(courseStarts[+b.dataset.start]);
  });

  draw();

  let located = false; // 처음 한 번만 현재 위치를 찾습니다.
  const locateOnce = () => { if (!located) { located = true; findMe(false); } };
  stationMount = mountMap({
    box: app.querySelector('#map'),
    host: app,
    options: { zoomControl: false },
    center: () => origin,
    zoom: 15,
    onFail: () => { if (app.isConnected) locateOnce(); }, // 지도 없이도 목록은 가까운 순으로
    onReady: map => {
      stationMap = map;
      markers = [];
      me = null;
      if (!map) return;
      L.control.zoom({ position: 'bottomright' }).addTo(map);
      map.on('moveend', () => drawMarkers());
      if (openStationId !== null) {
        const id = openStationId;
        openStationId = null;
        located = true;
        origin = stationById.get(id).pos;
        base.textContent = `${stationById.get(id).name} 기준 · 가까운 순`;
        pick(id);
      } else {
        moveTo(origin);
        draw();
        locateOnce();
      }
    }
  });
}

/* 홈: 내 주변 대여소 (가까운 3곳 + 작은 지도) */
function initHomeStations() {
  const root = document.querySelector('.near');
  if (!root) return;
  const list = root.querySelector('.near-list');
  const input = root.querySelector('input');
  const base = root.querySelector('.near-base');
  const locate = root.querySelector('.near-locate');
  const box = root.querySelector('.near-map');
  let origin = DEFAULT_POS, picked = null, map = null, markers = [], me = null, started = false;

  const meters = (a, b) => {
    const rad = Math.PI / 180;
    const x = (b[1] - a[1]) * rad * Math.cos((a[0] + b[0]) * rad / 2);
    return Math.hypot(x, (b[0] - a[0]) * rad) * 6371000;
  };
  const distText = m => m < 1000 ? `${Math.round(m / 10) * 10}m` : `${(m / 1000).toFixed(1)}km`;
  const nearest = () => {
    const q = input.value.trim();
    return stationList
      .filter(s => s.name.includes(q) || s.gu.includes(q))
      .map(s => ({ ...s, d: meters(origin, s.pos) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 3);
  };

  function draw(move = true) {
    const items = nearest();
    if (!items.some(s => s.id === picked)) picked = items.length ? items[0].id : null;
    list.innerHTML = items.map(s => `
      <li><button type="button" class="${s.id === picked ? 'on' : ''}" data-near="${s.id}" aria-pressed="${s.id === picked}">
        <span><b>${s.name}</b><small>${s.gu} · ${distText(s.d)}</small></span>
        <em class="${s.count ? '' : 'zero'}">${s.count}대</em>
      </button></li>`).join('') || '<li class="empty">일치하는 대여소가 없어요. 다른 이름이나 자치구를 입력해 주세요.</li>';
    if (!map) return;
    markers.forEach(m => m.remove());
    markers = items.map(s => L.marker(s.pos, {
      title: `${s.name}, ${s.count}대`,
      zIndexOffset: s.id === picked ? 1000 : 0,
      icon: L.divIcon({
        className: 'st-pin-wrap',
        html: `<span class="st-pin${s.count ? '' : ' zero'}${s.id === picked ? ' selected' : ''}"><i>${s.count}</i></span>`,
        iconSize: [40, 48],
        iconAnchor: [20, 46]
      })
    }).addTo(map).on('click', () => { picked = s.id; draw(false); }));
    if (move && picked !== null) map.setView(stationById.get(picked).pos, 16);
  }

  function start() {
    started = true;
    const touch = window.matchMedia('(pointer: coarse)').matches;
    mountMap({
      box,
      host: box,
      // 페이지 스크롤을 가로채지 않도록 휠 확대를 끄고, 터치 기기에서는 끌기도 끕니다.
      options: { scrollWheelZoom: false, dragging: !touch, touchZoom: !touch },
      center: () => origin,
      zoom: 16,
      onReady: created => {
        map = created;
        markers = [];
        me = null;
        if (map) draw();
      }
    });
  }

  list.addEventListener('click', e => {
    const b = e.target.closest('[data-near]');
    if (!b) return;
    picked = +b.dataset.near;
    draw();
  });
  input.addEventListener('input', () => { picked = null; draw(); });
  root.querySelector('.near-search').addEventListener('submit', e => { e.preventDefault(); picked = null; draw(); });
  root.querySelector('.near-more').addEventListener('click', () => { openStationId = picked; });
  locate.addEventListener('click', () => { // 위치 권한은 버튼을 눌렀을 때만, 그것도 매번 먼저 물어봅니다
    const fail = msg => { base.textContent = msg || '위치를 확인할 수 없어 여의도 기준으로 보여드려요.'; };
    if (!navigator.geolocation) return fail();
    askLocation().then(ok => {
      if (!ok) return fail('위치 사용을 허용하지 않아 여의도 기준으로 보여드려요.');
      base.textContent = '현재 위치 확인 중…';
      navigator.geolocation.getCurrentPosition(p => {
        origin = [p.coords.latitude, p.coords.longitude];
        base.textContent = '현재 위치 기준';
        input.value = '';
        picked = null;
        if (map) {
          if (me) me.remove();
          me = L.marker(origin, { title: '현재 위치', icon: L.divIcon({ className: 'me-pin', iconSize: [18, 18] }) }).addTo(map);
        }
        draw();
      }, () => fail(), { enableHighAccuracy: true, timeout: 8000 });
    });
  });

  draw();
  // 화면에 가까워질 때 지도를 불러오고, 다시 보일 때는 크기를 맞춥니다.
  if (!('IntersectionObserver' in window)) return start();
  new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    if (!started) start();
    else if (map) map.invalidateSize();
  }, { rootMargin: '200px' }).observe(box);
}
initHomeStations();
