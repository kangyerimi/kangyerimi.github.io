// =====================================================
// 코난의 포트폴리오 - main.js
// =====================================================


// =====================================================
// 1. 햄버거 메뉴 토글
//    클릭(이벤트) → isMenuOpen 바뀜(상태) → active 이름표(화면)
// =====================================================

// ① 찾기: 필요한 요소들을 HTML에서 찾아와요
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');

// 📦 상태: "메뉴가 지금 열려 있나요?" (처음엔 닫혀 있으니 false)
let isMenuOpen = false;

// 메뉴 열기/닫기 스위치 함수
const toggleMenu = () => {
  isMenuOpen = !isMenuOpen;  // 상태 뒤집기 (false → true, true → false)

  // 상태에 맞춰 화면 바꾸기
  navMenu.classList.toggle('active', isMenuOpen);
  hamburger.classList.toggle('active', isMenuOpen);

  // 화면 읽기 프로그램에게도 알려주기
  hamburger.setAttribute('aria-expanded', isMenuOpen);
  hamburger.setAttribute('aria-label', isMenuOpen ? '메뉴 닫기' : '메뉴 열기');
};

// 메뉴 닫기 함수 (메뉴 항목을 누른 뒤 메뉴를 닫을 때 써요)
const closeMenu = () => {
  isMenuOpen = false;  // 상태: 닫힘

  navMenu.classList.remove('active');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', false);
  hamburger.setAttribute('aria-label', '메뉴 열기');
};

// ② 귀 기울이기: 햄버거가 클릭되면 toggleMenu 실행!
hamburger.addEventListener('click', toggleMenu);


// =====================================================
// 2. 부드러운 스크롤
//    #으로 시작하는 링크를 누르면 그 섹션으로 스르륵 이동
// =====================================================

// href가 "#"으로 시작하는 링크를 모두 찾아요 (메뉴, 로고, Hero 버튼)
const anchorLinks = document.querySelectorAll('a[href^="#"]');

// 링크 하나하나에 클릭 이벤트를 달아줘요
anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');          // 예: "#about"
    const targetSection = document.querySelector(targetId); // id가 about인 섹션

    if (!targetSection) return;  // 섹션이 없으면 아무것도 안 함

    event.preventDefault();  // 🚫 기본 동작("휙" 점프) 막기

    targetSection.scrollIntoView({ behavior: 'smooth' });  // ✨ 스르륵 이동

    closeMenu();  // 휴대폰에서 메뉴가 열려 있었다면 닫기
  });
});

// =====================================================
// 3. 스크롤 반응: 헤더 배경 + 맨 위로 버튼
//    스크롤(이벤트) → scrollY 값(상태) → scrolled / show 이름표(화면)
// =====================================================

const header = document.querySelector('#header');
const scrollTopBtn = document.querySelector('#scroll-top');

// 📏 기준값 (README에 적을 숫자!)
const HEADER_SCROLL_POINT = 60;   // 60px 이상 → 헤더 배경 변경
const SCROLL_TOP_POINT = 300;     // 300px 이상 → 맨 위로 버튼 표시

const handleScroll = () => {
  const { scrollY } = window;  // 구조분해 할당: window에서 scrollY만 꺼내기

  // 조건이 true면 이름표 붙이고, false면 떼기
  header.classList.toggle('scrolled', scrollY >= HEADER_SCROLL_POINT);
  scrollTopBtn.classList.toggle('show', scrollY >= SCROLL_TOP_POINT);
};

// 스크롤할 때마다 handleScroll 실행
window.addEventListener('scroll', handleScroll);

// 페이지를 처음 열었을 때도 한 번 실행
// (새로고침했는데 이미 중간쯤 내려와 있는 경우를 위해)
handleScroll();

// ⬆ 맨 위로 버튼 클릭 → 맨 위로 스르륵
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// =====================================================
// 4. 스크롤 애니메이션 (Intersection Observer)
//    화면에 20% 들어옴(이벤트) → visible 이름표(화면)
// =====================================================

const revealElements = document.querySelectorAll('.reveal');

// 👮 경비원 만들기: "화면에 20% 이상 보이면 알려줘!"
const revealObserver = new IntersectionObserver((entries) => {
  // 구조분해 할당: entry에서 isIntersecting과 target만 꺼내기
  entries.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) {
      target.classList.add('visible');   // ✨ 나타나라!
      revealObserver.unobserve(target);  // 한 번 나타났으면 감시 끝
    }
  });
}, {
  threshold: 0.2   // 📏 기준값: 20% 보이면 실행 (README에 적을 숫자!)
});

// 경비원에게 reveal 요소들을 하나씩 맡기기
revealElements.forEach((element) => {
  revealObserver.observe(element);
});

// =====================================================
// 5. 다크 모드 + 로컬스토리지
//    클릭(이벤트) → currentTheme 바뀜(상태) → data-theme 속성(화면)
//    + 로컬스토리지에 저장해서 새로고침 후에도 유지
// =====================================================

const themeToggle = document.querySelector('#theme-toggle');
const THEME_KEY = 'theme';  // 사물함 칸 이름

// 🎁 보너스: 컴퓨터(시스템)가 다크모드인지 확인
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// 📦 상태: 지금 테마는? 
//    1순위: 사물함에 저장된 값 → 2순위: 컴퓨터 설정 → 3순위: 라이트
let currentTheme = localStorage.getItem(THEME_KEY) || (systemPrefersDark ? 'dark' : 'light');

// 🎨 상태를 화면에 그리는 함수
const renderTheme = () => {
  const html = document.documentElement;   // <html> 태그
  const isDark = currentTheme === 'dark';

  // ✅ 클래스 토글: dark 클래스를 붙이거나 떼기 (CSS의 html.dark 선택자가 반응)
  html.classList.toggle('dark', isDark);
  // data-theme 속성도 함께 맞추기 (CSS의 [data-theme="dark"] 선택자가 반응)
  html.setAttribute('data-theme', currentTheme);

  // 버튼 아이콘과 접근성 정보
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-pressed', isDark);
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

// 🔄 버튼을 눌렀을 때 할 일
const toggleTheme = () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';  // ① 상태 바꾸기
  localStorage.setItem(THEME_KEY, currentTheme);               // ② 사물함에 저장
  renderTheme();                                               // ③ 화면 다시 그리기
};

// 👂 버튼에 클릭 이벤트 연결
themeToggle.addEventListener('click', toggleTheme);

// 🚀 페이지를 처음 열 때 저장된 테마로 한 번 그려주기
renderTheme();


// =====================================================
// 6. 문의 폼 유효성 검사
//    입력/제출(이벤트) → formErrors 바뀜(상태) → 에러 메시지 표시/숨김(화면)
// =====================================================

const contactForm = document.querySelector('#contact-form');
const successMessage = document.querySelector('#success-message');

// 📧 이메일 모양 틀: [글자]@[글자].[글자]
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 📋 검사 규칙: 칸 이름 → 검사 방법 (문제가 있으면 에러 문장, 없으면 빈 문장 '')
const validators = {
  name: (value) => {
    if (value === '') return '이름을 입력해주세요.';
    return '';
  },
  email: (value) => {
    if (value === '') return '이메일을 입력해주세요.';
    if (!EMAIL_PATTERN.test(value)) return '올바른 이메일 형식이 아니에요. (예: conan@email.com)';
    return '';
  },
  message: (value) => {
    if (value === '') return '메시지를 입력해주세요.';
    return '';
  },
};

// 📦 상태: 각 칸의 에러 메시지 ('' = 문제 없음)
const formErrors = {
  name: '',
  email: '',
  message: '',
};

// 🎨 상태를 화면에 그리기: 한 칸의 에러 메시지 보여주기/숨기기
const renderFieldError = (fieldName) => {
  const input = document.querySelector(`#${fieldName}`);
  const errorBox = document.querySelector(`#${fieldName}-error`);
  const errorText = formErrors[fieldName];
  const hasError = errorText !== '';

  errorBox.textContent = errorText;            // 칸 아래에 에러 문장 쓰기 (없으면 지우기)
  input.classList.toggle('invalid', hasError); // 빨간 테두리 켜기/끄기
  input.setAttribute('aria-invalid', hasError);
};

// 🔍 한 칸 검사하기 → 통과하면 true, 아니면 false
const validateField = (fieldName) => {
  const { value } = document.querySelector(`#${fieldName}`);  // 구조분해 할당
  formErrors[fieldName] = validators[fieldName](value.trim()); // ① 상태 바꾸기
  renderFieldError(fieldName);                                 // ② 화면 그리기
  return formErrors[fieldName] === '';
};

// 칸 이름 목록: ['name', 'email', 'message']
const fieldNames = Object.keys(validators);

// ⌨ input 이벤트: 경고가 떠 있는 칸은 고치는 동안 실시간으로 다시 검사
fieldNames.forEach((fieldName) => {
  const input = document.querySelector(`#${fieldName}`);

  input.addEventListener('input', () => {
    if (formErrors[fieldName] !== '') {
      validateField(fieldName);
    }
    successMessage.textContent = '';  // 다시 입력하기 시작하면 성공 메시지 지우기
  });
});

// 📮 submit 이벤트: Send 버튼을 눌렀을 때
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();  // 🚫 기본 동작(페이지 새로고침) 막기!

  // 모든 칸을 검사하고, 통과 못 한 칸만 골라내기 (filter)
  const invalidFields = fieldNames.filter((fieldName) => !validateField(fieldName));

  // ❌ 문제가 있으면: 첫 번째로 틀린 칸에 커서를 놓고 멈추기
  if (invalidFields.length > 0) {
    successMessage.textContent = '';
    document.querySelector(`#${invalidFields[0]}`).focus();
    return;
  }

  // 🎉 모두 통과! 성공 메시지 보여주기 (템플릿 리터럴)
  const name = document.querySelector('#name').value.trim();
  successMessage.textContent = `${name}님, 메시지가 전송되었어요! 곧 답장 드릴게요. 🕵️`;

  contactForm.reset();  // 입력 칸 비우기
});

// =====================================================
// 7. GitHub 프로젝트 불러오기 (fetch + async/await) + 언어별 필터
//    API 호출(이벤트) → loading/success/error/empty(상태) → Projects 섹션(화면)
//    필터 클릭(이벤트) → filter(상태) → 카드 목록(화면)
// =====================================================

const GITHUB_USERNAME = 'kangyerimi';
const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

// 🙈 카드로 보여주지 않을 저장소 이름
const HIDDEN_REPOS = ['-', 'test-again', 'test-3-1'];

// 🧪 테스트 스위치: 평소엔 ''
//    'loading' → 로딩 화면 고정 / 'error' → 에러 화면 / 'empty' → 빈 화면
const TEST_MODE = '';

const projectsStatus = document.querySelector('#projects-status');
const projectsGrid = document.querySelector('#projects-grid');
const filterButtons = document.querySelector('#filter-buttons');

// 📦 상태
const projectsState = {
  status: 'idle',     // 'loading' | 'success' | 'error' | 'empty'
  repos: [],          // 가져온 저장소 목록
  errorMessage: '',   // 에러가 났을 때 이유
  filter: 'all',      // 🗂 보너스: 지금 선택된 언어 ('all' = 전체)
};

// 🛡 안전장치: 글자 속 <, > 같은 기호를 HTML로 착각하지 않게 바꿔주기
const escapeHTML = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

// 저장소의 언어 (없으면 '기타')
const getLanguage = (repo) => repo.language || '기타';

// 🗂 저장소 1개 → 카드 HTML 1개 (구조분해 할당 + 템플릿 리터럴)
const createProjectCard = ({ name, description, html_url, language, stargazers_count, updated_at }) => {
  const updatedDate = new Date(updated_at).toLocaleDateString('ko-KR');

  return `
    <article class="project-card">
      <h3 class="project-title">${escapeHTML(name)}</h3>
      <p class="project-desc">${escapeHTML(description || '설명이 아직 없어요.')}</p>
      <ul class="project-meta">
        <li>💻 ${escapeHTML(language || '기타')}</li>
        <li>⭐ ${stargazers_count}</li>
        <li>🕒 ${updatedDate}</li>
      </ul>
      <a href="${escapeHTML(html_url)}" class="project-link" target="_blank" rel="noopener noreferrer">GitHub에서 보기 →</a>
    </article>
  `;
};

// 🗂 보너스: 필터 버튼 그리기
const renderFilterButtons = () => {
  const { status, repos, filter } = projectsState;

  // 성공 상태가 아니면 필터 버튼을 보여주지 않아요
  if (status !== 'success') {
    filterButtons.innerHTML = '';
    return;
  }

  // 언어 목록 만들기: map으로 언어만 뽑고 → Set으로 중복 제거 → 맨 앞에 'all'
  const languages = ['all', ...new Set(repos.map(getLanguage))];

  filterButtons.innerHTML = languages
    .map((language) => {
      const isActive = language === filter;
      const label = language === 'all' ? '전체' : language;

      return `
        <button type="button"
                class="filter-btn ${isActive ? 'active' : ''}"
                data-filter="${escapeHTML(language)}"
                aria-pressed="${isActive}">
          ${escapeHTML(label)}
        </button>
      `;
    })
    .join('');
};

// 🎨 상태를 보고 Projects 섹션 그리기
const renderProjects = () => {
  const { status, repos, errorMessage, filter } = projectsState;  // 구조분해 할당

  // 먼저 깨끗이 비우기
  projectsStatus.innerHTML = '';
  projectsGrid.innerHTML = '';
  renderFilterButtons();

  if (status === 'loading') {
    projectsStatus.innerHTML = `
      <div class="spinner" aria-hidden="true"></div>
      <p>프로젝트를 불러오는 중...</p>
    `;
  } else if (status === 'error') {
    projectsStatus.innerHTML = `
      <p class="status-error">😢 프로젝트를 불러올 수 없습니다.</p>
      <p class="status-detail">${escapeHTML(errorMessage)}</p>
      <button type="button" class="btn btn-primary" id="retry-btn">다시 시도</button>
    `;
    document.querySelector('#retry-btn').addEventListener('click', fetchProjects);
  } else if (status === 'empty') {
    projectsStatus.innerHTML = `<p>📭 표시할 프로젝트가 없습니다.</p>`;
  } else if (status === 'success') {
    // 🧹 filter: 선택된 언어의 저장소만 골라내기 ('all'이면 전부)
    const visibleRepos = filter === 'all'
      ? repos
      : repos.filter((repo) => getLanguage(repo) === filter);

    // 🗺 map: 저장소 목록 → 카드 HTML 목록 → join으로 합치기
    projectsGrid.innerHTML = visibleRepos.map(createProjectCard).join('');
  }
};

// 👆 보너스: 필터 버튼 클릭 (이벤트 위임: 부모 상자에 한 번만 귀를 달기)
filterButtons.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;  // 버튼이 아닌 빈 곳을 눌렀으면 무시

  projectsState.filter = button.dataset.filter;  // ① 상태 바꾸기
  renderProjects();                              // ② 다시 그리기
});

// 🛎 GitHub에 주문 넣기
async function fetchProjects() {
  // ① 로딩 상태로 바꾸고 화면 그리기
  projectsState.status = 'loading';
  renderProjects();

  if (TEST_MODE === 'loading') return;  // 🧪 테스트: 로딩 화면에서 멈추기

  try {
    if (TEST_MODE === 'error') {
      throw new Error('테스트용 에러예요.');  // 🧪 테스트: 일부러 사고 내기
    }

    // ② 주문하고 기다리기
    const response = await fetch(API_URL);

    // ③ 배달 사고 확인
    if (response.status === 403) {
      throw new Error('GitHub 요청 한도(시간당 60회)를 넘었어요. 잠시 후 다시 시도해주세요. (403)');
    }
    if (!response.ok) {
      throw new Error(`GitHub 응답 오류가 발생했어요. (${response.status})`);
    }

    // ④ 포장 뜯기
    const data = await response.json();

    // ⑤ filter: 포크한 저장소와 숨길 저장소 빼기
    const repos = TEST_MODE === 'empty'
      ? []
      : data.filter((repo) => !repo.fork && !HIDDEN_REPOS.includes(repo.name));

    // ⑥ 상태 바꾸기: 하나라도 있으면 success, 없으면 empty
    projectsState.repos = repos;
    projectsState.filter = 'all';
    projectsState.status = repos.length > 0 ? 'success' : 'empty';
  } catch (error) {
    // 🛟 어떤 사고든 여기서 받아서 error 상태로
    projectsState.status = 'error';
    projectsState.errorMessage = error.message;
  }

  // ⑦ 바뀐 상태로 다시 그리기
  renderProjects();
}

// 🚀 페이지가 열리면 바로 주문!
fetchProjects();

// =====================================================
// 8. 보너스: 타자기 효과 (Hero 소개 문구가 한 글자씩 나타나기)
// =====================================================

const heroDesc = document.querySelector('#hero-desc');
const TYPING_TEXT = heroDesc.textContent;  // HTML에 적힌 문장을 그대로 가져오기
const TYPING_SPEED = 120;                  // 한 글자에 0.12초

// index번째 글자까지 보여주고, 잠시 뒤 다음 글자로
const typeText = (index = 0) => {
  heroDesc.textContent = TYPING_TEXT.slice(0, index);  // 0번째부터 index번째 글자까지 자르기

  if (index < TYPING_TEXT.length) {
    setTimeout(() => typeText(index + 1), TYPING_SPEED);  // 0.12초 뒤에 한 글자 더!
  }
};

// 움직임 줄이기 설정을 켠 사람에게는 효과 없이 바로 보여주기 (배려 ♿)
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  heroDesc.classList.add('typing');  // 깜빡이는 커서 | 켜기
  typeText();
}