/* 마이페이지 (시안용 예시 데이터: 실제 이용 기록이 아닙니다) */
const KCAL_PER_KM = 30;   // 가정: 자전거 1km 주행당 소모 열량
const CO2_PER_KM = 0.21;  // 가정: 승용차 대신 탔을 때 줄어드는 탄소(kg/km)

// [며칠 전, 출발 대여소 번호, 반납 대여소 번호, 이용 시간(분), 거리(km)]
const rideLog = [
  [1, 207, 5784, 38, 7.2], [3, 310, 3552, 27, 4.8], [5, 3552, 2645, 46, 8.9],
  [9, 207, 207, 55, 10.4], [12, 310, 310, 19, 3.1], [20, 5885, 207, 41, 7.6],
  [27, 3552, 3552, 33, 5.5], [44, 207, 310, 52, 9.8], [71, 2645, 3552, 48, 8.7],
  [103, 310, 207, 36, 6.3], [158, 5885, 5885, 29, 4.9], [240, 207, 5784, 44, 8.1]
];
const periods = { 30: '최근 30일', 365: '최근 1년', 0: '전체' };

const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
const dateText = d => `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
const stationName = id => (stationById.get(id) || {}).name || '대여소';

function mypageHtml(userId) {
  if (!userId) {
    return `<section class="my-empty"><h2>마이페이지</h2><p>로그인하면 이용권과 이용내역, 라이딩 기록을 볼 수 있어요.</p>
      <button type="button" class="btn login-cta">로그인하기 (시안)</button></section>`;
  }
  const used = 12, total = 30;
  return `<section class="my">
    <small>MY PAGE</small>
    <h2>${userId}님 마이페이지</h2>
    <p>표시되는 이용권과 기록은 시안용 예시 데이터예요.</p>

    <div class="my-head"><h3>나의 라이딩</h3>
      <div class="my-tabs" role="group" aria-label="기간 선택">
        ${[30, 365, 0].map((d, i) => `<button type="button" data-days="${d}" class="${i ? '' : 'on'}" aria-pressed="${!i}">${periods[d]}</button>`).join('')}
      </div>
    </div>
    <div class="my-stats" aria-live="polite"></div>
    <p class="my-basis">칼로리는 1km당 ${KCAL_PER_KM}kcal, 탄소저감은 1km당 ${CO2_PER_KM}kg으로 가정한 추정값이에요.</p>

    <div class="my-head"><h3>이용 중인 이용권</h3></div>
    <article class="my-pass">
      <div><span class="kicker">사용 중</span><h4>정기권 30일 · 1회 1시간</h4>
        <p>${dateText(daysAgo(used))} ~ ${dateText(daysAgo(used - total + 1))}</p></div>
      <b class="my-dday">${total - used}일 남음</b>
      <progress max="${total}" value="${used}" aria-label="이용권 사용 기간 ${total}일 중 ${used}일 경과"></progress>
      <a href="#pass">이용권 추가 구매 →</a>
    </article>

    <div class="my-head"><h3>이용내역</h3></div>
    <div class="my-scroll"><table class="my-table">
      <thead><tr><th scope="col">날짜</th><th scope="col">대여 → 반납</th><th scope="col">시간</th><th scope="col">거리</th><th scope="col">칼로리</th><th scope="col">탄소저감</th></tr></thead>
      <tbody></tbody>
    </table></div>
  </section>`;
}

function initMypage(root) {
  if (!root.querySelector('.my-stats')) return;
  const draw = days => {
    const rides = rideLog.filter(r => !days || r[0] <= days);
    const min = rides.reduce((a, r) => a + r[3], 0);
    const km = rides.reduce((a, r) => a + r[4], 0);
    const time = min < 60 ? `${min}분` : `${Math.floor(min / 60)}시간 ${min % 60}분`;
    const stat = (label, value, unit, sub) => `<div class="my-stat"><span>${label}</span><b>${value}<i>${unit}</i></b><small>${sub}</small></div>`;
    root.querySelector('.my-stats').innerHTML =
      stat('이용시간', time, '', `총 ${rides.length}회 이용`) +
      stat('이동거리', km.toFixed(1), 'km', `1회 평균 ${(km / (rides.length || 1)).toFixed(1)}km`) +
      stat('소모 칼로리', Math.round(km * KCAL_PER_KM).toLocaleString('ko-KR'), 'kcal', '추정값') +
      stat('탄소저감', (km * CO2_PER_KM).toFixed(1), 'kg', '승용차 대신 이용한 경우');
    root.querySelector('.my-table tbody').innerHTML = rides.map(r => `<tr>
      <td>${dateText(daysAgo(r[0]))}</td><td>${stationName(r[1])} → ${stationName(r[2])}</td>
      <td>${r[3]}분</td><td>${r[4]}km</td><td>${Math.round(r[4] * KCAL_PER_KM)}kcal</td><td>${(r[4] * CO2_PER_KM).toFixed(2)}kg</td></tr>`).join('');
  };
  root.querySelector('.my-tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-days]');
    if (!b) return;
    root.querySelectorAll('[data-days]').forEach(x => {
      x.classList.toggle('on', x === b);
      x.setAttribute('aria-pressed', x === b);
    });
    draw(+b.dataset.days);
  });
  draw(30);
}
