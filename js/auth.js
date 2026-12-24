/* 로그인·회원가입 시안: 실제 인증이 없고, 입력한 값은 저장하거나 보내지 않습니다.
   아이디만 화면 표시용으로 메모리에 잠시 들고 있습니다. (새로고침하면 사라짐) */
const ID_RULE = /^[A-Za-z0-9_]{4,16}$/;

const authNotice = '<p class="auth-notice">포트폴리오용 비공식 시안이에요.<br><b>실제로 쓰는 아이디·비밀번호는 입력하지 마세요.</b></p>';
const field = (name, label, type, extra = '') => `
  <label class="auth-field">${label}
    <input name="${name}" type="${type}" autocomplete="off" ${extra}>
  </label>`;

function loginHtml() {
  return `<section class="auth">
    <h2>로그인</h2>
    ${authNotice}
    <form class="auth-form" data-form="login" novalidate>
      ${field('id', '아이디', 'text', 'maxlength="16" placeholder="영문, 숫자, _ 4~16자"')}
      ${field('pw', '비밀번호', 'password', 'maxlength="20" placeholder="아무 값이나 8자 이상"')}
      <label class="auth-check"><input type="checkbox" name="keep"> 로그인 상태 유지 (시안)</label>
      <p class="auth-error" role="alert"></p>
      <button type="submit" class="btn">로그인</button>
      <button type="button" class="auth-demo">체험 계정으로 둘러보기</button>
    </form>
    <p class="auth-switch">아직 회원이 아니신가요? <a href="#signup">회원가입</a></p>
  </section>`;
}

function signupHtml() {
  return `<section class="auth">
    <h2>회원가입</h2>
    ${authNotice}
    <form class="auth-form" data-form="signup" novalidate>
      ${field('id', '아이디', 'text', 'maxlength="16" placeholder="영문, 숫자, _ 4~16자"')}
      ${field('pw', '비밀번호', 'password', 'maxlength="20" placeholder="8자 이상"')}
      ${field('pw2', '비밀번호 확인', 'password', 'maxlength="20" placeholder="한 번 더 입력"')}
      ${field('email', '이메일', 'email', 'maxlength="60" placeholder="example@example.com"')}
      <fieldset class="auth-terms">
        <legend>약관 동의</legend>
        <label class="auth-check all"><input type="checkbox" data-all> 전체 동의</label>
        <label class="auth-check"><input type="checkbox" name="age"> [필수] 만 13세 이상이에요</label>
        <label class="auth-check"><input type="checkbox" name="terms"> [필수] 서비스 이용약관 동의 (시안)</label>
        <label class="auth-check"><input type="checkbox" name="privacy"> [필수] 개인정보 수집·이용 동의 (시안)</label>
        <label class="auth-check"><input type="checkbox" name="news"> [선택] 이벤트·소식 받기</label>
      </fieldset>
      <p class="auth-error" role="alert"></p>
      <button type="submit" class="btn">가입하기</button>
    </form>
    <p class="auth-switch">이미 계정이 있나요? <a href="#login">로그인</a></p>
  </section>`;
}

// onLogin(id): 로그인 처리는 main.js 가 담당합니다.
function initAuth(root, onLogin) {
  const form = root.querySelector('.auth-form');
  const error = form.querySelector('.auth-error');
  const fail = (name, message) => {
    error.textContent = message;
    form.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
    const el = form.elements[name];
    el.setAttribute('aria-invalid', 'true');
    el.focus();
  };

  const demo = form.querySelector('.auth-demo');
  if (demo) demo.onclick = () => onLogin('bike_rider01');

  const all = form.querySelector('[data-all]');
  if (all) {
    const boxes = [...form.querySelectorAll('.auth-terms input[name]')];
    all.onchange = () => boxes.forEach(b => { b.checked = all.checked; });
    boxes.forEach(b => { b.addEventListener('change', () => { all.checked = boxes.every(x => x.checked); }); });
  }

  form.onsubmit = e => {
    e.preventDefault();
    const v = form.elements;
    const id = v.id.value.trim();
    if (!ID_RULE.test(id)) return fail('id', '아이디는 영문, 숫자, _ 로 4~16자를 입력해 주세요.');
    if (v.pw.value.length < 8) return fail('pw', '비밀번호는 8자 이상 입력해 주세요.');
    if (form.dataset.form === 'login') return onLogin(id);

    if (v.pw.value !== v.pw2.value) return fail('pw2', '비밀번호가 서로 달라요.');
    if (!v.email.value.trim() || !v.email.checkValidity()) return fail('email', '이메일 형식을 확인해 주세요.');
    for (const name of ['age', 'terms', 'privacy']) {
      if (!v[name].checked) return fail(name, '필수 항목에 모두 동의해 주세요.');
    }
    form.reset(); // 입력한 값은 바로 지웁니다.
    root.querySelector('.auth').innerHTML = `<h2>가입 화면 시안 완료</h2>
      <p><b>${id}</b>님, 환영해요. 실제 계정은 만들어지지 않았어요.</p>
      <button type="button" class="btn">이 아이디로 시작하기</button>`;
    root.querySelector('.auth .btn').onclick = () => onLogin(id);
  };
}
