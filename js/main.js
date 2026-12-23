// =========================================================
// 포트폴리오 동작 스크립트
// 모든 기능은 "이벤트 → 상태 변경 → 화면 업데이트(render)" 순서로 움직입니다.
// =========================================================

// ---------- 설정값 (README에 같은 값을 적어 두었습니다) ----------
const GITHUB_USER = 'qjskffj-code';
const SCROLL_TOP_SHOW = 300; // 이 값(px) 이상 내려가면 맨 위로 버튼 표시
const HEADER_CHANGE = 60; // 이 값(px) 이상 내려가면 헤더 배경색 변경
const REVEAL_THRESHOLD = 0.2; // 요소가 20% 보이면 나타나는 애니메이션 실행
const REPO_COUNT = 6; // 화면에 보여 줄 저장소 개수
const REPO_CACHE_KEY = 'repoCache'; // 저장소 목록을 잠시 저장하는 localStorage 이름
const REPO_CACHE_TIME = 10 * 60 * 1000; // 10분 동안은 저장된 목록을 다시 사용
const TYPING_SPEED = 45; // 타이핑 효과: 한 글자당 시간(ms)

// 한 줄 소개 문장. 가운데 조각만 파란 그라데이션으로 강조합니다.
const HEADLINE = [
  { text: '배운 것을 업무에 바로 적용하는 ' },
  { text: '기획·경영사무', highlight: true },
  { text: ' 지원자입니다.' },
];

// ---------- 화면 전체의 상태 ----------
const state = {
  theme: 'light', // 'light' | 'dark'
  menuOpen: false,
  repos: {
    status: 'loading', // 'loading' | 'success' | 'error' | 'empty'
    items: [],
    errorMessage: '',
    note: '', // 저장해 둔 목록을 보여 줄 때의 안내 문구
  },
  filter: '전체',
};

// ---------- 자주 쓰는 요소 선택 ----------
const root = document.documentElement;
const header = document.querySelector('#header');
const nav = document.querySelector('#nav');
const menuBtn = document.querySelector('#menuBtn');
const themeToggle = document.querySelector('#themeToggle');
const toTop = document.querySelector('#toTop');
const navLinks = document.querySelectorAll('.nav__link');
const repoGrid = document.querySelector('#repoGrid');
const repoStatus = document.querySelector('#repoStatus');
const filters = document.querySelector('#filters');
const featureGrid = document.querySelector('#featureGrid');
const modal = document.querySelector('#projectModal');
const modalContent = document.querySelector('#modalContent');
const modalClose = document.querySelector('#modalClose');
const form = document.querySelector('#contactForm');
const formResult = document.querySelector('#formResult');

// GitHub에서 받은 글자를 HTML에 넣기 전에 특수문자를 바꿔 안전하게 만듭니다.
const escapeHTML = (text) =>
  String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

// =========================================================
// 1. 다크 모드: 버튼 클릭 → state.theme 변경 → 화면 색 변경 + localStorage 저장
// =========================================================
const getSavedTheme = () => {
  try {
    return localStorage.getItem('theme');
  } catch (error) {
    return null; // 저장소를 쓸 수 없는 환경이면 저장값 없이 진행
  }
};

const renderTheme = () => {
  root.setAttribute('data-theme', state.theme);
  const isDark = state.theme === 'dark';
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 바꾸기' : '다크 모드로 바꾸기');
};

const setTheme = (theme, save = true) => {
  state.theme = theme;
  renderTheme();
  if (save) {
    try {
      localStorage.setItem('theme', theme);
    } catch (error) {
      // 저장이 안 되는 환경에서도 화면 전환은 그대로 동작
    }
  }
};

const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

// 저장된 값이 있으면 그 값을, 없으면 시스템 설정(prefers-color-scheme)을 따릅니다.
setTheme(getSavedTheme() || (systemDark.matches ? 'dark' : 'light'), false);

themeToggle.addEventListener('click', () => {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');
});

// 사용자가 직접 고른 적이 없을 때만 시스템 설정 변화를 따라갑니다.
systemDark.addEventListener('change', (event) => {
  if (!getSavedTheme()) setTheme(event.matches ? 'dark' : 'light', false);
});

// =========================================================
// 2. 햄버거 메뉴: 버튼 클릭 → state.menuOpen 변경 → 메뉴 표시/숨김
// =========================================================
const renderMenu = () => {
  nav.classList.toggle('active', state.menuOpen);
  menuBtn.setAttribute('aria-expanded', String(state.menuOpen));
  menuBtn.setAttribute('aria-label', state.menuOpen ? '메뉴 닫기' : '메뉴 열기');
};

menuBtn.addEventListener('click', () => {
  state.menuOpen = !state.menuOpen;
  renderMenu();
});

// 메뉴 링크를 누르면 해당 섹션으로 부드럽게 이동하고 메뉴는 닫습니다.
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', link.getAttribute('href'));
    state.menuOpen = false;
    renderMenu();
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.menuOpen) {
    state.menuOpen = false;
    renderMenu();
    menuBtn.focus();
  }
});

// =========================================================
// 3. 스크롤: 헤더 배경색(60px), 맨 위로 버튼(300px)
// =========================================================
const onScroll = () => {
  const { scrollY } = window;
  header.classList.toggle('scrolled', scrollY >= HEADER_CHANGE);
  toTop.classList.toggle('show', scrollY >= SCROLL_TOP_SHOW);
};

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 지금 보고 있는 섹션의 메뉴를 강조합니다.
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle('current', link.getAttribute('href') === `#${target.id}`);
      });
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);
document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

// =========================================================
// 4. 스크롤 애니메이션: 요소가 20% 보이면 .visible 추가
// =========================================================
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: REVEAL_THRESHOLD }
);
document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

// =========================================================
// 5. 타이핑 효과 (보너스): 한 줄 소개만 처음 한 번 한 글자씩 보여 줍니다
//    글자 수 상태(typedCount)가 늘 때마다 → 화면을 다시 그림
// =========================================================
const typed = document.querySelector('#typed');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const totalLetters = HEADLINE.reduce((sum, { text }) => sum + [...text].length, 0);
let typedCount = 0;

// 지금까지 써진 글자 수만큼만 잘라서 그립니다. (강조 조각은 span으로 감쌈)
const renderTyping = () => {
  let left = typedCount;
  typed.innerHTML = HEADLINE.map(({ text, highlight }) => {
    const part = [...text].slice(0, Math.max(left, 0)).join('');
    left -= [...text].length;
    if (!part) return '';
    return highlight ? `<span class="hero__highlight">${escapeHTML(part)}</span>` : escapeHTML(part);
  }).join('');
};

const finishTyping = () => {
  typedCount = totalLetters;
  renderTyping();
  setTimeout(() => typed.classList.add('done'), reduceMotion ? 0 : 1000); // 1초 뒤 커서 숨김
};

if (reduceMotion) {
  finishTyping(); // '동작 줄이기'를 켠 사용자에게는 처음부터 전체 문장
} else {
  const typeNext = () => {
    typedCount += 1;
    renderTyping();
    if (typedCount < totalLetters) setTimeout(typeNext, TYPING_SPEED);
    else finishTyping();
  };
  setTimeout(typeNext, 300);
}

// =========================================================
// 6. 대표 프로젝트: js/projects.js 데이터 → 카드 렌더링 → 클릭 시 상세 창
// =========================================================

// 글 안의 표시를 HTML로 바꿉니다. 나머지 글자는 모두 escapeHTML로 안전하게 처리합니다.
//   [[용어|뜻]] → 점선 밑줄 + 설명(툴팁),  **키워드** → 강조
const richText = (source) => {
  const pattern = /\[\[([^|\]]+)\|([^\]]+)\]\]|\*\*([^*]+)\*\*/g;
  let html = '';
  let last = 0;
  let match = pattern.exec(source);
  while (match) {
    const [whole, word, meaning, strong] = match;
    html += escapeHTML(source.slice(last, match.index));
    html += strong
      ? `<strong class="mark">${escapeHTML(strong)}</strong>`
      : `<span class="term" tabindex="0">${escapeHTML(word)}<span class="term__tip" role="tooltip">${escapeHTML(meaning)}</span></span>`;
    last = match.index + whole.length;
    match = pattern.exec(source);
  }
  return html + escapeHTML(source.slice(last));
};

const MEDAL_SVG = `<svg class="medal" viewBox="0 0 24 24" aria-hidden="true">
  <path class="medal__ribbon" d="M6.5 2.5h4l2 6h-4zM17.5 2.5h-4l-2 6h4z"/>
  <circle class="medal__coin" cx="12" cy="15" r="6.5"/>
  <path class="medal__star" d="M12 11.4l1.1 2.2 2.4.35-1.75 1.7.42 2.4L12 16.9l-2.17 1.15.42-2.4-1.75-1.7 2.4-.35z"/>
</svg>`;

// 버튼(카드) 안에는 목록 태그를 넣을 수 없어서, 카드에서는 span으로 만듭니다.
const tagList = (tags = [], box = 'ul', item = 'li') =>
  `<${box} class="tags">${tags.map((tag) => `<${item} class="tag">${escapeHTML(tag)}</${item}>`).join('')}</${box}>`;

// 프로젝트 하나를 카드 HTML로 바꿉니다. (구조분해 할당 + 템플릿 리터럴)
const projectCard = (project) => {
  const { id, title, subtitle, meta, summary, metric, image, badge, tags, cardImageFit } = project;
  return `
    <li class="card reveal">
      <button class="card__button" type="button" data-id="${escapeHTML(id)}" aria-haspopup="dialog" aria-label="${escapeHTML(title)} 자세히 보기">
        <span class="card__media${cardImageFit ? ' card__media--fit' : ''}">
          <img src="${escapeHTML(image.src)}" alt="${escapeHTML(image.alt)}" loading="lazy">
          ${badge ? `<span class="card__badge">${MEDAL_SVG}${escapeHTML(badge)}</span>` : ''}
        </span>
        <span class="card__body">
          <span class="card__meta">${meta.map((item) => `<span>${escapeHTML(item)}</span>`).join('')}</span>
          <span class="card__title">${escapeHTML(title)}</span>
          <span class="card__subtitle">${escapeHTML(subtitle)}</span>
          <span class="card__summary">${escapeHTML(summary)}</span>
          ${metric ? `<span class="metric"><span class="metric__value">${escapeHTML(metric.value)}</span><span class="metric__label">${escapeHTML(metric.label)}</span></span>` : ''}
          ${tagList(tags, 'span', 'span')}
          <span class="card__more">자세히 보기</span>
        </span>
      </button>
    </li>`;
};

featureGrid.innerHTML = PROJECTS.map(projectCard).join('');
featureGrid.querySelectorAll('.reveal').forEach((card) => revealObserver.observe(card)); // 새로 그린 카드도 스크롤 애니메이션 적용

// 상세 창 안의 번호 붙은 소제목 + 내용
const modalSection = (number, title, inner) => `
  <section class="modal-section">
    <h3 class="modal-section__title"><span class="modal-section__num" aria-hidden="true">${String(number).padStart(2, '0')}</span>${escapeHTML(title)}</h3>
    ${inner}
  </section>`;

const infoBox = ({ info, tags, links = [] }) => `
  <div class="info">
    <dl>${info.map(({ label, value }) => `<div class="info__row"><dt>${escapeHTML(label)}</dt><dd>${richText(value)}</dd></div>`).join('')}</dl>
    ${tagList(tags)}
    ${links.length ? `<p class="info__links">${links.map(({ label, url }) => `<a href="${escapeHTML(url)}" target="_blank" rel="noopener">${escapeHTML(label)} ↗</a>`).join('')}</p>` : ''}
  </div>`;

const gallery = (shots) => `
  <div class="modal__gallery">
    ${shots
      .map(({ title, src, alt }) => `${title ? `<h4 class="modal__gallery-title">${escapeHTML(title)}</h4>` : ''}<figure><img src="${escapeHTML(src)}" alt="${escapeHTML(alt)}" loading="lazy"></figure>`)
      .join('')}
  </div>`;

// 상세 창 상태: 열린 프로젝트(openProjectId)가 바뀌면 → 창을 그리거나 닫음
let openProjectId = null;
let returnFocus = null;

const renderModal = () => {
  const project = PROJECTS.find(({ id }) => id === openProjectId);
  if (!project) {
    if (modal.open) modal.close();
    return;
  }
  const { title, subtitle, summary, image, imageWide, badge, sections, gallery: shots = [] } = project;
  const parts = [modalSection(1, '프로젝트 소개', infoBox(project))];
  sections.forEach(({ title: partTitle, items }) => {
    const list = `<ul class="dot-list">${items.map((item) => `<li>${richText(item)}</li>`).join('')}</ul>`;
    parts.push(modalSection(parts.length + 1, partTitle, list));
  });
  if (shots.length) parts.push(modalSection(parts.length + 1, '화면', gallery(shots)));

  modalContent.innerHTML = `
    <figure class="modal__hero${imageWide ? ' modal__hero--wide' : ''}">
      <img src="${escapeHTML(image.src)}" alt="${escapeHTML(image.alt)}">
    </figure>
    ${image.caption ? `<p class="modal__caption">${escapeHTML(image.caption)}</p>` : ''}
    <div class="modal__body">
      ${badge ? `<span class="modal__badge">${MEDAL_SVG}${escapeHTML(badge)}</span>` : ''}
      <h2 class="modal__title" id="modalTitle">${escapeHTML(title)}</h2>
      <p class="modal__subtitle">${escapeHTML(subtitle)}</p>
      <p class="modal__summary">${escapeHTML(summary)}</p>
      ${parts.join('')}
    </div>`;

  document.body.classList.add('locked');
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  modalClose.focus();
};

featureGrid.addEventListener('click', (event) => {
  const button = event.target.closest('.card__button');
  if (!button) return;
  returnFocus = button;
  openProjectId = button.dataset.id;
  renderModal();
});

modalClose.addEventListener('click', () => {
  openProjectId = null;
  renderModal();
});

// 창 바깥(어두운 배경)을 누르면 닫습니다.
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    openProjectId = null;
    renderModal();
  }
});

// Esc 키나 닫기 버튼 등 어떤 방법으로 닫혀도 상태를 맞춥니다.
modal.addEventListener('close', () => {
  openProjectId = null;
  document.body.classList.remove('locked');
  if (returnFocus) returnFocus.focus();
});

// 용어 설명: 휴대폰에서는 눌러서 열고 닫습니다. 화면 밖으로 나가면 왼쪽/오른쪽에 붙입니다.
const placeTip = (term) => {
  term.classList.remove('left', 'right');
  const tip = term.querySelector('.term__tip');
  const { left, width } = term.getBoundingClientRect();
  const center = left + width / 2;
  const half = tip.offsetWidth / 2;
  if (center - half < 8) term.classList.add('left');
  else if (center + half > document.documentElement.clientWidth - 8) term.classList.add('right');
};

document.addEventListener('click', (event) => {
  const term = event.target.closest('.term');
  document.querySelectorAll('.term.open').forEach((open) => {
    if (open !== term) open.classList.remove('open');
  });
  if (term) {
    placeTip(term);
    term.classList.toggle('open');
  }
});

['mouseover', 'focusin'].forEach((type) => {
  document.addEventListener(type, (event) => {
    const term = event.target.closest && event.target.closest('.term');
    if (term) placeTip(term);
  });
});

// =========================================================
// 7. GitHub API: 요청 → state.repos.status 변경 → Projects 화면 렌더링
// =========================================================
const formatDate = (iso) =>
  new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(iso));

// 저장소 하나를 카드 HTML로 바꿉니다. (구조분해 할당 + 템플릿 리터럴)
const repoCard = (repo) => {
  const { name, description, language, html_url: url, pushed_at: pushedAt } = repo;
  return `
    <li class="repo">
      <a class="repo__link" href="${escapeHTML(url)}" target="_blank" rel="noopener">
        <h4 class="repo__name">${escapeHTML(name)}</h4>
        <p class="repo__desc">${escapeHTML(description || '설명이 아직 없습니다.')}</p>
        <p class="repo__meta">
          <span>${escapeHTML(language || '기타')}</span>
          <span>${formatDate(pushedAt)} 업데이트</span>
        </p>
      </a>
    </li>`;
};

// 필터 버튼: 저장소에 있는 언어 목록으로 만듭니다.
const renderFilters = () => {
  const { status, items } = state.repos;
  if (status !== 'success') {
    filters.innerHTML = '';
    return;
  }
  const languages = ['전체', ...new Set(items.map((repo) => repo.language || '기타'))];
  filters.innerHTML = languages
    .map(
      (lang) =>
        `<button class="filter-btn${lang === state.filter ? ' selected' : ''}" type="button" data-lang="${escapeHTML(lang)}" aria-pressed="${lang === state.filter}">${escapeHTML(lang)}</button>`
    )
    .join('');
};

const renderRepos = () => {
  const { status, items, errorMessage } = state.repos;
  repoStatus.className = `repo-status ${status}`;
  repoGrid.setAttribute('aria-busy', String(status === 'loading'));

  if (status === 'loading') {
    repoStatus.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>로딩 중...</span>';
    repoGrid.innerHTML = '';
  } else if (status === 'error') {
    repoStatus.innerHTML = `<span>프로젝트를 불러올 수 없습니다. ${escapeHTML(errorMessage)}</span>
      <button class="btn btn--ghost btn--small" id="retryBtn" type="button">다시 시도</button>`;
    repoGrid.innerHTML = '';
    document.querySelector('#retryBtn').addEventListener('click', loadRepos);
  } else if (status === 'empty') {
    repoStatus.textContent = '표시할 프로젝트가 없습니다.';
    repoGrid.innerHTML = '';
  } else {
    // 필터 상태에 맞는 저장소만 골라 카드로 바꿉니다.
    const visible = state.filter === '전체' ? items : items.filter((repo) => (repo.language || '기타') === state.filter);
    repoStatus.textContent = state.repos.note || '';
    repoGrid.innerHTML = visible.map(repoCard).join('');
  }
  renderFilters();
};

const setRepos = (changes) => {
  state.repos = { ...state.repos, ...changes };
  renderRepos();
};

// 불러온 목록을 브라우저에 잠시 저장해 두고(10분), 새로고침할 때 다시 요청하지 않습니다.
// 같은 와이파이(IP)를 여러 사람이 쓰면 시간당 60회 한도에 금방 걸리기 때문입니다.
const readRepoCache = () => {
  try {
    return JSON.parse(localStorage.getItem(REPO_CACHE_KEY));
  } catch {
    return null;
  }
};

const saveRepoCache = (items) => {
  // 카드에 쓰는 값만 골라 저장합니다.
  const slim = items.map(({ name, description, language, html_url, pushed_at }) => ({
    name, description, language, html_url, pushed_at,
  }));
  localStorage.setItem(REPO_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), items: slim }));
};

const showRepos = (items, note = '') => {
  state.filter = '전체';
  setRepos({ status: items.length ? 'success' : 'empty', items, note });
};

async function loadRepos() {
  const cache = readRepoCache();
  if (cache && Date.now() - cache.savedAt < REPO_CACHE_TIME) {
    showRepos(cache.items); // 10분 안에 불러온 목록이 있으면 요청하지 않음
    return;
  }

  setRepos({ status: 'loading', errorMessage: '', note: '' });
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`);

    if (response.status === 403 || response.status === 429) {
      throw new Error('요청 한도(시간당 60회)를 넘었습니다. 잠시 후 다시 시도해 주세요.');
    }
    if (!response.ok) {
      throw new Error(`(오류 코드 ${response.status})`);
    }

    const data = await response.json();
    const repos = data
      .filter((repo) => !repo.fork) // 다른 사람 저장소를 복사한 것은 제외
      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
      .slice(0, REPO_COUNT);

    saveRepoCache(repos);
    showRepos(repos);
  } catch (error) {
    // 실패해도 예전에 저장해 둔 목록이 있으면 그것을 보여 줍니다.
    if (cache && cache.items.length) {
      showRepos(cache.items, `지금은 GitHub에서 새로 불러올 수 없어 ${formatDate(cache.savedAt)}에 저장한 목록을 보여 줍니다.`);
      return;
    }
    const offline = error instanceof TypeError; // 네트워크 자체가 끊긴 경우
    setRepos({ status: 'error', errorMessage: offline ? '인터넷 연결을 확인해 주세요.' : error.message });
  }
}

// 필터 버튼 클릭 → state.filter 변경 → 목록 다시 그리기
filters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  state.filter = button.dataset.lang;
  renderRepos();
});

loadRepos();

// =========================================================
// 8. 문의 폼: 입력 → 유효성 상태 변경 → 에러 메시지 표시/숨김
// =========================================================
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const rules = {
  name: (value) => (value ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value) return '이메일을 입력해 주세요.';
    return EMAIL_PATTERN.test(value) ? '' : '이메일 형식이 올바르지 않습니다. 예: name@example.com';
  },
  message: (value) => {
    if (!value) return '메시지를 입력해 주세요.';
    return value.length >= 10 ? '' : '메시지는 10자 이상 입력해 주세요.';
  },
};

// 필드별 에러 상태
const formErrors = { name: '', email: '', message: '' };

const renderField = (key) => {
  const input = form.querySelector(`#${key}`);
  const error = form.querySelector(`#${key}Error`);
  const message = formErrors[key];
  error.textContent = message;
  input.closest('.field').classList.toggle('invalid', Boolean(message));
  input.setAttribute('aria-invalid', String(Boolean(message)));
};

const validateField = (key) => {
  const value = form.querySelector(`#${key}`).value.trim();
  formErrors[key] = rules[key](value);
  renderField(key);
  return !formErrors[key];
};

// 입력할 때마다: 이미 에러가 보이는 칸만 다시 검사해서 고치면 바로 사라지게 합니다.
Object.keys(rules).forEach((key) => {
  form.querySelector(`#${key}`).addEventListener('input', () => {
    formResult.textContent = '';
    if (formErrors[key]) validateField(key);
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault(); // 페이지 새로고침(기본 제출) 방지
  Object.keys(rules).forEach(validateField);
  const firstInvalid = Object.keys(rules).find((key) => formErrors[key]);

  if (firstInvalid) {
    form.querySelector(`#${firstInvalid}`).focus();
    return;
  }

  const name = form.querySelector('#name').value.trim();
  formResult.textContent = `${name}님, 메시지가 접수되었습니다. 감사합니다! (연습용 폼이라 실제로 전송되지는 않습니다)`;
  form.reset();
});

// 저작권 연도
document.querySelector('#year').textContent = new Date().getFullYear();
