# 🕵️ 코난의 포트폴리오 (HTML · CSS · JavaScript · GitHub API)

> Windows + VS Code(Live Server) 환경에서 외부 라이브러리 없이 **순수 HTML · CSS · JavaScript**만으로 반응형 포트폴리오 웹사이트를 처음부터 끝까지 만들고,
> 기능 하나를 완성할 때마다 브라우저에서 동작을 확인하며 **"이벤트 → 상태 변경 → 화면 업데이트"** 흐름을 검증한 기록입니다.

![데스크톱 화면](./screenshots/desktop.png)

> 📸 **증빙:** 데스크톱(1024px 이상) 첫 화면. 로고 왼쪽 · 메뉴 오른쪽(Flexbox), Hero 인사말과 CTA 버튼 2개 (요구사항: 반응형 레이아웃, Hero 섹션)

| 구분 | 주소 |
|---|---|
| 🌐 배포 URL | https://kangyerimi.github.io/ |
| 🐙 저장소 | https://github.com/kangyerimi/kangyerimi.github.io |

---

## 목차

1. [프로젝트 개요](#1-프로젝트-개요)
2. [실행 환경](#2-실행-환경)
3. [실행 방법](#3-실행-방법)
4. [수행 체크리스트](#4-수행-체크리스트)
5. [파일 구조](#5-파일-구조)
6. [개발 과정 한눈에 보기](#6-개발-과정-한눈에-보기)
7. [기준값](#7-기준값)
8. [HTML 구조 (시맨틱 마크업)](#8-html-구조-시맨틱-마크업)
9. [CSS 변수와 다크 모드 변수](#9-css-변수와-다크-모드-변수)
10. [레이아웃 (Flexbox · Grid)](#10-레이아웃-flexbox--grid)
11. [반응형 디자인](#11-반응형-디자인)
12. [햄버거 메뉴와 부드러운 스크롤](#12-햄버거-메뉴와-부드러운-스크롤)
13. [스크롤 반응 기능](#13-스크롤-반응-기능)
14. [다크 모드와 로컬스토리지](#14-다크-모드와-로컬스토리지)
15. [폼 유효성 검사](#15-폼-유효성-검사)
16. [GitHub API 연동](#16-github-api-연동)
17. [보너스 과제](#17-보너스-과제)
18. [상태 → 렌더링 흐름 정리](#18-상태--렌더링-흐름-정리)
19. [GitHub Pages 배포](#19-github-pages-배포)
20. [트러블슈팅](#20-트러블슈팅)
21. [검증 방법 요약](#21-검증-방법-요약)
22. [개념 정리](#22-개념-정리)
23. [배운 점과 향후 개선](#23-배운-점과-향후-개선)
24. [평가 피드백 반영 내역](#24-평가-피드백-반영-내역)

---

## 1. 프로젝트 개요

**미션 목표:** 화면을 그리는 데서 그치지 않고, **"사용자 이벤트 → DOM 조작 → 화면 변화"** 가 연결되는 웹의 동작 원리를 결과물로 확인한다. React 학습 전 필수 개념(DOM 조작, 이벤트, 비동기)을 직접 구현해 체득한다.

| 영역 | 한 일 |
|---|---|
| HTML | `header`, `nav`, `main`, `section`, `article`, `footer` 시맨틱 태그로 6개 섹션(Hero, About, Skills, Projects, Contact, Footer) 구성 |
| CSS | `:root` 변수로 색상 · 폰트 · 간격 정의, `[data-theme="dark"]` · `html.dark` 다크 모드 변수, Flexbox · Grid 레이아웃, 모바일 퍼스트 반응형 |
| 인터랙션 | 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑 버튼, 네비게이션 배경 변경, 스크롤 애니메이션(Intersection Observer) |
| 상태 유지 | 다크 모드를 `classList.toggle('dark')`로 전환하고 `localStorage`에 저장 → 새로고침 후에도 유지 |
| 폼 | 필수값 · 이메일 형식 검사, 입력 칸 아래 에러 메시지, `event.preventDefault()` 후 성공 메시지 |
| API 연동 | `fetch` + `async/await`로 GitHub 저장소 목록을 불러와 카드로 렌더링, 로딩 · 성공 · 에러 · 빈 상태 UI |
| 보너스 | 언어별 프로젝트 필터, 타이핑 효과, 시스템 다크 모드 감지 (`prefers-color-scheme`) |
| 배포 | GitHub Pages (`kangyerimi.github.io`) |

React, Vue, jQuery, Bootstrap, Tailwind CSS 등 외부 라이브러리 없이 작성했고, 웹 폰트(Google Fonts · Noto Sans KR)만 사용했습니다.

---

## 2. 실행 환경

| 항목 | 값 |
|---|---|
| OS | Windows |
| 에디터 | Visual Studio Code + Live Server 확장 (Ritwick Dey) |
| 브라우저 | Microsoft Edge, Chrome (Chromium 기반 최신 버전) |
| Git | git version 2.56.1.windows.2 |
| 배포 | GitHub Pages (`main` 브랜치 / `/ (root)`) |
| 외부 리소스 | Google Fonts (Noto Sans KR), GitHub REST API |

![Git 설치 확인](./screenshots/git-version.png)

> 📸 **증빙:** `git --version` 실행 결과 (사용자 경로와 이메일은 마스킹)

---

## 3. 실행 방법

**배포된 사이트:** https://kangyerimi.github.io/

**로컬 실행:**

```bash
# 1. 저장소 복제
git clone https://github.com/kangyerimi/kangyerimi.github.io.git

# 2. VS Code로 폴더 열기
code kangyerimi.github.io

# 3. index.html 오른쪽 클릭 → Open with Live Server
#    → http://127.0.0.1:5500/index.html
```

> 💡 `index.html`을 더블클릭해서 `file://` 주소로 열어도 화면은 보이지만, 개발 중에는 저장할 때마다 자동으로 새로고침되는 Live Server를 사용했습니다.
> GitHub API는 로그인 없이 **시간당 60회** 제한이 있어서, 짧은 시간에 새로고침을 반복하면 에러 상태(403)가 표시될 수 있습니다.

---

## 4. 수행 체크리스트

- [x] [프로젝트 폴더 구조 분리](#5-파일-구조) (`index.html`, `css/`, `js/`, `images/`)
- [x] [VS Code + Live Server 실시간 개발 환경](#2-실행-환경)
- [x] [시맨틱 태그 · 6개 섹션 · 앵커 링크 · alt · label for-id](#8-html-구조-시맨틱-마크업)
- [x] [CSS 변수(`:root`) + 다크 모드 변수(`[data-theme="dark"]`)](#9-css-변수와-다크-모드-변수)
- [x] [네비게이션 Flexbox / Projects 카드 Grid(auto-fit, minmax)](#10-레이아웃-flexbox--grid)
- [x] [모바일 퍼스트(초기 로딩 이점 포함), 768px · 1024px 브레이크포인트, 모바일 햄버거 버튼](#11-반응형-디자인)
- [x] [버튼 · 카드 hover + transition, 카드 box-shadow](#113-시각-효과)
- [x] [`defer`, `const`/`let`, `addEventListener` (onclick · 인라인 스타일 미사용)](#12-햄버거-메뉴와-부드러운-스크롤)
- [x] [햄버거 메뉴 토글 (`classList.toggle('active')`)](#121-햄버거-메뉴-토글)
- [x] [부드러운 스크롤](#122-부드러운-스크롤)
- [x] [스크롤 탑 버튼 (300px) · 네비게이션 배경 변경 (60px)](#131-네비게이션-배경-변경과-스크롤-탑-버튼)
- [x] [스크롤 애니메이션 (Intersection Observer, threshold 0.2)](#132-스크롤-애니메이션)
- [x] [다크 모드 토글 (`classList.toggle('dark')`) + localStorage 유지](#14-다크-모드와-로컬스토리지)
- [x] [폼 필수값 · 이메일 형식 검사, 에러 메시지, preventDefault, 성공 메시지](#15-폼-유효성-검사)
- [x] [fetch + async/await, try/catch, 로딩 · 성공 · 에러 · 빈 상태 UI, 403 처리](#16-github-api-연동)
- [x] [화살표 함수, 템플릿 리터럴, 구조분해 할당, map · filter · forEach](#22-개념-정리)
- [x] ["상태 → 렌더링" 흐름 3가지 이상 (6가지 구현)](#18-상태--렌더링-흐름-정리)
- [x] [GitHub Pages 배포](#19-github-pages-배포)
- [x] [보너스: 언어 필터 · 타이핑 효과 · 시스템 다크 모드 감지](#17-보너스-과제)
- [ ] 보너스: 폼 실제 전송 (Formspree / EmailJS) → [향후 개선](#232-향후-개선)

---

## 5. 파일 구조

```
kangyerimi.github.io/
├── index.html          # 메인 페이지 (6개 섹션 마크업)
├── css/
│   └── style.css       # 전체 스타일 (변수 → 기본 → 레이아웃 → 반응형 → 상태 클래스 순)
├── js/
│   └── main.js         # 전체 동작 (DOM 조작 · 이벤트 · 상태 · API)
├── images/
│   └── profile.jpg     # About 섹션 프로필 이미지
├── screenshots/        # README에 첨부한 스크린샷
└── README.md           # 기술 문서 (이 파일)
```

### `main.js` 구성

기능 하나를 섹션 하나로 나누고, 섹션마다 맨 위 주석에 **이벤트 → 상태 → 화면** 흐름을 적어 두었습니다.

| 섹션 | 기능 | 사용한 이벤트 | 상태 |
|---|---|---|---|
| 1 | 햄버거 메뉴 토글 | `click` | `isMenuOpen` |
| 2 | 부드러운 스크롤 | `click` | — |
| 3 | 네비게이션 배경 · 스크롤 탑 버튼 | `scroll`, `click` | `scrollY` |
| 4 | 스크롤 애니메이션 | Intersection Observer | — |
| 5 | 다크 모드 + localStorage | `click` | `currentTheme` |
| 6 | 폼 유효성 검사 | `submit`, `input` | `formErrors` |
| 7 | GitHub API + 언어 필터 | 페이지 로드, `click` | `projectsState` (`status`, `repos`, `errorMessage`, `filter`) |
| 8 | 타이핑 효과 | 페이지 로드 | — |

### `style.css` 구성

| 번호 | 내용 |
|---|---|
| 1~2 | CSS 변수 (라이트 / 다크) |
| 3~4 | 기본 설정, 공통 클래스 (`.container`, `.section`) |
| 5~12 | 헤더 · Hero · 버튼 · About · Skills · Projects · Contact · Footer |
| 13~14 | 모바일 메뉴 · 햄버거, hover 효과 |
| 15~16 | 태블릿(768px) · 데스크톱(1024px) 미디어 쿼리 |
| 17~20 | 스크롤 반응, 폼 에러, Projects 상태 · 카드, 필터 버튼 · 타이핑 커서 |

---

## 6. 개발 과정 한눈에 보기

기능을 작은 단위로 나누어 **작성 → Live Server로 확인 → 다음 기능**을 반복했습니다.

| 단계 | 한 일 | 확인 방법 |
|---|---|---|
| 0 | VS Code · Live Server · Git 설치, Git 사용자 정보 설정 | `git --version` |
| 1 | 폴더 구조 생성, CSS · JS 연결 테스트 | 제목 색 변경(CSS), 콘솔 출력(JS) |
| 2 | HTML 6개 섹션 마크업 | CSS 없는 상태로 구조 확인, 앵커 링크 · label 클릭 |
| 3 | CSS 변수 · 다크 모드 변수 정의 | `<html data-theme="dark">`를 직접 붙여 다크 세트 확인 |
| 4 | Flexbox · Grid 레이아웃 | 창 너비를 줄여 Grid 칸 수 변화 확인 |
| 5 | 모바일 퍼스트 반응형, 햄버거 모양, hover 효과 | 개발자 도구 기기 모드 375 / 800 / 1280px |
| 6 | 햄버거 메뉴 토글, 부드러운 스크롤 | 375px에서 메뉴 열기 · 닫기, 메뉴 클릭 이동 |
| 7 | 네비게이션 배경 · 스크롤 탑 버튼 · 스크롤 애니메이션 | 스크롤하며 클래스 변화 확인 |
| 8 | 다크 모드 토글 + localStorage | 새로고침 후 유지, 응용 프로그램 탭에서 저장값 확인 |
| 9 | 폼 유효성 검사 | 빈칸 · 잘못된 이메일 · 공백만 입력 · 정상 입력 |
| 10 | GitHub API 연동, 4가지 상태 UI | `TEST_MODE` 스위치로 상태별 화면 확인 |
| 11 | 보너스: 언어 필터, 타이핑 효과 | 필터 클릭, 새로고침 |
| 12 | GitHub 업로드, GitHub Pages 배포 | 배포 URL에서 전체 기능 재확인 |
| 13 | 모바일 한글 줄바꿈 수정 (`word-break: keep-all`) | 375px에서 제목 줄바꿈 재확인 후 재배포 |
| 14 | README 작성 | — |

> 💡 과제 문서의 "다크 모드 토글"을 JavaScript로 만들기 전에, **CSS 변수와 다크 모드 변수를 먼저** 정의했습니다.
> 색을 처음부터 변수로 관리해 두면, 나중에 JavaScript는 `data-theme` 속성만 바꾸면 되기 때문입니다.

---

## 7. 기준값

과제에서 자유롭게 정하되 README에 명시하라고 한 값입니다.

| 항목 | 값 | 정한 이유 | 위치 |
|---|---|---|---|
| 네비게이션 배경 변경 | **스크롤 60px 이상** | 헤더 높이(`--header-height: 64px`)와 비슷한 거리. 본문이 헤더 아래로 들어가기 시작하는 시점에 배경을 깔아 글자 겹침을 막음 | `main.js` → `HEADER_SCROLL_POINT` |
| 스크롤 탑 버튼 표시 | **스크롤 300px 이상** | 첫 화면(Hero) 일부를 지나 "되돌아갈 필요"가 생기는 거리. 맨 위 근처에서는 버튼이 내용을 가리지 않도록 숨김 | `main.js` → `SCROLL_TOP_POINT` |
| Intersection Observer threshold | **0.2** (요소가 20% 보이면 실행) | 0에 가까우면 화면 밖에서 애니메이션이 끝나 버리고, 너무 크면 요소가 한참 보인 뒤에야 나타남. 과제 권장값(0.2 이상) 중 가장 자연스러운 값 | `main.js` → `revealObserver` |
| 브레이크포인트 | **768px** (태블릿) / **1024px** (데스크톱) | 과제 지정값. 세로 태블릿 · 노트북 너비의 일반적인 경계 | `style.css` 15 · 16 |
| 타이핑 효과 속도 | **120ms** (한 글자당) | 소개 문장(14자)이 약 1.7초 안에 끝나 기다리는 느낌이 없도록 | `main.js` → `TYPING_SPEED` |
| Projects에서 제외한 저장소 | 포크 저장소, `-`, `test-again`, `test-3-1` | 연습용 · 테스트용 저장소는 포트폴리오에 맞지 않아 제외 | `main.js` → `HIDDEN_REPOS` |

---

## 8. HTML 구조 (시맨틱 마크업)

### 8.1 구조 설계 기준

전체 레이아웃을 `div`로만 감싸지 않고, 영역마다 의미가 있는 태그를 사용했습니다.

```
<header>  로고 · <nav> 메뉴 · 다크 모드 버튼 · 햄버거 버튼
<main>
  <section id="hero">      인사말, CTA 버튼 2개
  <section id="about">     프로필 이미지, 자기소개
  <section id="skills">    기술 스택 목록 (ul > li)
  <section id="projects">  GitHub API 카드 (article, JS로 생성)
  <section id="contact">   문의 폼
</main>
<footer>  저작권, 소셜 링크
```

| 기준 | 설명 |
|---|---|
| 섹션 순서 | 방문자가 나를 알아가는 순서: **인사(Hero) → 소개(About) → 할 수 있는 것(Skills) → 만든 것(Projects) → 연락(Contact)** |
| `section` | 제목(`h2`)을 가진 하나의 주제 단위 |
| `article` | 프로젝트 카드처럼 따로 떼어 놓아도 의미가 완성되는 독립 콘텐츠 |
| `ul > li` | Skills는 순서가 없는 목록이므로 목록 태그 사용 |
| 제목 단계 | 페이지 제목 `h1` 1개, 섹션 제목 `h2`, 카드 제목 `h3` |

**섹션별 역할**

| 영역 | 태그 | 역할 |
|---|---|---|
| 헤더 | `header` > `nav` | 사이트 이름(로고)과 섹션 이동 메뉴. 모든 위치에서 접근할 수 있도록 상단 고정 |
| Hero | `section#hero` | 페이지 제목(`h1`)과 첫인사, 다음 행동을 유도하는 CTA 버튼 2개 |
| About | `section#about` | 프로필 이미지와 자기소개 |
| Skills | `section#skills` > `ul` > `li` | 순서가 없는 기술 목록이므로 목록 태그 사용 |
| Projects | `section#projects` > `article` | 카드 하나가 저장소 하나. 제목 · 설명 · 링크를 모두 갖춰 **따로 떼어 내도 의미가 완성**되므로 `article` 사용 |
| Contact | `section#contact` > `form` | 라벨과 연결된 입력 칸, 에러 · 성공 메시지 영역 |
| 푸터 | `footer` | 저작권과 외부 링크. 본문과 분리된 부가 정보 |

**시맨틱 태그를 쓴 이유**
- 화면 읽기 프로그램이 "배너 · 탐색 · 본문 · 바닥글"을 구분해서 읽을 수 있음 (접근성)
- 검색엔진이 페이지의 핵심 내용(`main`)과 부가 정보를 구분할 수 있음
- 코드만 봐도 각 영역의 역할이 드러나서 유지보수가 쉬움

### 8.2 앵커 링크 · alt · label

```html
<!-- 앵커 링크: href="#id" ↔ section id 매칭 -->
<a href="#about" class="nav-link">About</a>
<section class="section" id="about">

<!-- 의미 있는 alt -->
<img src="images/profile.jpg" alt="코난의 프로필 사진" class="about-img">
<span class="skill-icon" aria-hidden="true">🧱</span>   <!-- 장식용 아이콘은 읽지 않도록 -->

<!-- label for ↔ input id 연결 -->
<label for="email">이메일</label>
<input type="email" id="email" name="email" placeholder="example@email.com">
<p class="error-message" id="email-error"></p>
```

| 요구사항 | 적용 |
|---|---|
| 앵커 링크 | 메뉴 4개 + 로고(`#hero`) + Hero 버튼 2개(`#projects`, `#contact`) |
| 모든 이미지 alt | 프로필 이미지에 설명형 alt, 장식용 이모지는 `aria-hidden="true"` |
| label for-id | 이름 · 이메일 · 메시지 3개 모두 연결 → 라벨 글자를 클릭해도 입력 칸에 포커스됨 |
| `novalidate` | 브라우저 기본 검사 말풍선을 끄고 JavaScript로 직접 검사 ([15장](#15-폼-유효성-검사)) |

### 8.3 CSS · JS 연결 확인

```html
<link rel="stylesheet" href="css/style.css">
<script src="js/main.js" defer></script>
```

`defer`를 붙여 **HTML 파싱이 끝난 뒤** 스크립트가 실행되도록 했습니다. `main.js`는 시작하자마자 `querySelector`로 요소를 찾기 때문에, HTML이 다 만들어지기 전에 실행되면 `null`을 받게 됩니다.

| CSS 연결 확인 | JS 연결 확인 |
|:---:|:---:|
| ![CSS 연결 확인](./screenshots/live-server-first.png) | ![JS 연결 확인](./screenshots/js-connected.png) |

> 📸 **증빙:** (왼쪽) Live Server(`127.0.0.1:5500`)로 띄운 첫 화면, 테스트용 CSS로 제목 색 변경 확인 · (오른쪽) 콘솔에 `main.js 연결 성공!` 출력

![HTML만 있는 화면](./screenshots/html-only.png)

> 📸 **증빙:** CSS를 입히기 전 HTML만 있는 상태. 시맨틱 구조와 섹션 순서가 스타일 없이도 읽히는 것을 확인

---

## 9. CSS 변수와 다크 모드 변수

### 9.1 `:root` 변수 정의

색상 · 폰트 · 간격 · 그림자 · 전환 속도를 모두 변수로 정의하고, 이후 모든 스타일은 `var()`로만 값을 가져오도록 작성했습니다.

```css
:root {
  /* 색상 */
  --color-bg: #f8fafc;
  --color-text: #1e293b;
  --color-primary: #1e40af;     /* 메인색 (코난의 파란 재킷) */
  --color-accent: #dc2626;      /* 포인트색 (빨간 나비넥타이) */
  --color-header-scrolled: rgba(255, 255, 255, 0.95);

  /* 폰트 */
  --font-main: 'Noto Sans KR', sans-serif;
  --fs-hero: 2.25rem;

  /* 간격 · 기타 */
  --space-md: 1.5rem;
  --radius: 12px;
  --transition: 0.3s ease;
  --header-height: 64px;
}
```

| 변수 그룹 | 예 | 사용 이유 |
|---|---|---|
| 색상 | `--color-primary`, `--color-error` | 다크 모드에서 값만 교체하기 위해 |
| 폰트 크기 | `--fs-hero`, `--fs-xl` | 미디어 쿼리에서 변수 값만 바꿔 화면 크기별로 조절 |
| 간격 | `--space-sm` ~ `--space-xl` | 여백 규칙을 통일 |
| 기타 | `--radius`, `--transition`, `--header-height` | 둥글기 · 전환 속도 · 헤더 높이를 한곳에서 관리 |

**간격 변수 사용 예:** 섹션 · 카드 · 폼의 여백을 모두 같은 간격 단계(`xs` 8px → `sm` 16px → `md` 24px → `lg` 48px → `xl` 80px)에서 골라 썼습니다.

```css
.section      { padding: var(--space-xl) 0; }             /* 섹션 위아래 여백 */
.skill-card   { padding: var(--space-md); }               /* 카드 안쪽 여백 */
.skills-list  { gap: var(--space-md); }                   /* 카드 사이 간격 */
.section-desc { margin-bottom: var(--space-lg); }         /* 설명과 목록 사이 */
html          { scroll-padding-top: var(--header-height); } /* 앵커 이동 시 헤더 높이만큼 띄우기 */

@media (min-width: 1024px) {
  :root { --space-xl: 7rem; }   /* 데스크톱에서는 변수 값 하나로 모든 섹션 여백이 넓어짐 */
}
```

### 9.2 다크 모드 변수 (`[data-theme="dark"]`)

같은 변수 이름에 다른 값을 넣은 세트를 하나 더 정의했습니다. `<html>`에 `dark` 클래스(또는 `data-theme="dark"` 속성)가 붙으면 이 값이 `:root` 값을 덮어씁니다.

```css
[data-theme="dark"],
html.dark {
  --color-bg: #0f172a;
  --color-bg-alt: #1e293b;
  --color-text: #e2e8f0;
  --color-primary: #60a5fa;
  --color-header-scrolled: rgba(15, 23, 42, 0.95);
  --shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}
```

**검증:** JavaScript를 만들기 전에 `<html lang="ko" data-theme="dark">`로 직접 수정해 보았습니다. CSS는 한 줄도 바꾸지 않았는데 페이지 전체 색이 바뀌었고, 다크 모드 구현이 **"속성 하나 붙이기"** 로 끝난다는 것을 확인했습니다.

| 라이트 (기본) | 다크 (`data-theme="dark"` 직접 추가) |
|:---:|:---:|
| ![라이트](./screenshots/css-light.png) | ![다크 테스트](./screenshots/css-dark-test.png) |

> 📸 **증빙:** 같은 CSS에서 `data-theme` 속성 유무만으로 색 세트가 바뀜 (이 시점은 레이아웃 작성 전)

> 💡 과제 요구사항의 `[data-theme="dark"]` 선택자와, JavaScript의 `classList.toggle('dark')`로 붙는 `html.dark` 선택자를 **같은 변수 세트에 함께 연결**했습니다. JavaScript는 테마를 바꿀 때 클래스와 속성을 함께 맞추므로 두 방식이 항상 같은 상태를 가리킵니다 ([14장](#14-다크-모드와-로컬스토리지)).

### 9.3 기본 설정

| 설정 | 목적 |
|---|---|
| `box-sizing: border-box` | padding · border를 포함해 크기 계산 |
| `img { max-width: 100% }` | 이미지가 화면 밖으로 넘치지 않게 |
| `html { scroll-padding-top: var(--header-height) }` | 앵커 이동 시 고정 헤더에 섹션 제목이 가려지지 않게 |
| `body { transition: background-color, color }` | 다크 모드 전환이 부드럽게 |
| `body { word-break: keep-all }` | 한글이 음절이 아닌 **단어 단위**로 줄바꿈되도록 ([트러블슈팅 8](#트러블슈팅-8-모바일에서-한글-제목이-음절-단위로-줄바꿈됨)) |

---

## 10. 레이아웃 (Flexbox · Grid)

### 10.1 네비게이션: Flexbox

```css
.nav {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.nav-menu {
  display: flex;
  margin-left: auto;   /* 남는 공간을 모두 왼쪽 여백으로 → 메뉴가 오른쪽 끝으로 */
}
```

```
[로고] ←───── margin-left: auto (남는 공간) ─────→ [About] [Skills] [Projects] [Contact] [🌙]
```

![Flexbox 레이아웃](./screenshots/layout-flexbox.png)

> 📸 **증빙:** 로고는 왼쪽, 메뉴와 다크 모드 버튼은 오른쪽 (요구사항: 네비게이션 Flexbox)

Flexbox는 네비게이션 외에도 **한 줄로 정렬하는 곳**에 사용했습니다.

| 위치 | 방향 | 목적 |
|---|---|---|
| `.nav`, `.nav-buttons` | 가로 | 로고 · 메뉴 · 버튼 정렬 |
| `.hero-buttons` | 가로 (`flex-wrap`) | CTA 버튼 2개, 좁으면 줄바꿈 |
| `.about-content` | 모바일 세로 → 태블릿부터 가로 | 사진과 소개글 배치 전환 |
| `.contact-form`, `.form-group` | 세로 | 라벨 · 입력 칸 · 에러 메시지 쌓기 |
| `.footer-inner` | 모바일 세로 → 태블릿부터 가로 | 저작권 · 소셜 링크 |

### 10.2 카드 목록: Grid (auto-fit · minmax)

```css
.skills-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}
```

| 부분 | 의미 |
|---|---|
| `minmax(260px, 1fr)` | 한 칸은 최소 260px, 남는 공간은 칸끼리 균등 분배 |
| `auto-fit` | 컨테이너 너비에 들어가는 만큼 칸 수를 자동 결정 |
| 결과 | **미디어 쿼리 없이** 화면 너비에 따라 칸 수가 바뀜 |

| 넓은 화면 (6칸) | 좁은 화면 (4칸 + 2칸) |
|:---:|:---:|
| ![넓은 화면](./screenshots/grid-wide.png) | ![좁은 화면](./screenshots/grid-narrow.png) |

> 📸 **증빙:** 같은 CSS에서 창 너비만 줄였을 때 Skills 카드의 칸 수가 자동으로 바뀜 (요구사항: Grid auto-fit, minmax)

### 10.3 Flexbox와 Grid를 나눈 기준

| | Flexbox | Grid |
|---|---|---|
| 차원 | **1차원** (가로 또는 세로 한 줄) | **2차원** (행과 열 동시) |
| 기준 | 내용의 크기에 맞춰 한 줄로 흘려보낼 때 | 칸의 크기를 맞춰 격자로 배치할 때 |
| 유연성 | 아이템 수나 내용 길이가 바뀌어도 남는 공간을 알아서 나눔 (`margin-left: auto`, `flex-wrap`) | 칸 크기 규칙(`minmax`)만 정하면 아이템 수와 화면 너비에 따라 행 · 열이 자동으로 늘고 줄어듦 |
| 이 프로젝트 | 네비게이션, 버튼 묶음, 폼, Footer | Skills 카드, Projects 카드 |

| 레이아웃 | 선택 | 이유 |
|---|---|---|
| 네비게이션 | Flexbox | 로고 · 메뉴 · 버튼이 한 줄이고, 메뉴만 오른쪽 끝으로 밀어야 함 |
| Hero 버튼 | Flexbox | 버튼 2개를 가운데 정렬하고, 좁으면 줄바꿈 |
| About | Flexbox | 모바일 세로 → 태블릿 가로로 **방향만** 바꾸면 됨 (`flex-direction`) |
| 문의 폼 | Flexbox | 라벨 · 입력 칸 · 에러 메시지를 세로로 쌓고 간격만 맞추면 됨 |
| Skills · Projects | Grid | 개수가 바뀌는 카드를 **같은 너비**로 맞춰 여러 줄에 배치해야 함 |

---

## 11. 반응형 디자인

### 11.1 모바일 퍼스트와 브레이크포인트

기본 CSS를 **휴대폰 화면 기준**으로 작성하고, `min-width` 미디어 쿼리로 화면이 커질 때 바뀌는 부분만 덧붙였습니다.

```css
/* 기본 = 모바일 (0 ~ 767px) */

@media (min-width: 768px) {   /* 태블릿 */
  .hamburger { display: none; }
  .nav-menu { position: static; flex-direction: row; opacity: 1; visibility: visible; }
  :root { --fs-hero: 3rem; --fs-xl: 2.25rem; }
  .about-content { flex-direction: row; }
}

@media (min-width: 1024px) {  /* 데스크톱 */
  :root { --fs-hero: 3.75rem; --space-xl: 7rem; }
}
```

| 항목 | 📱 모바일 (~767px) | 📟 태블릿 (768px~) | 💻 데스크톱 (1024px~) |
|---|---|---|---|
| 네비게이션 | 메뉴 숨김 + 햄버거 버튼 | 가로 메뉴, 햄버거 숨김 | 가로 메뉴 |
| Hero 제목 | 2.25rem | 3rem | 3.75rem |
| About | 사진 위 · 글 아래 | 사진 · 글 가로 배치 | 가로 배치, 간격 확대 |
| Footer | 세로 정렬 | 양 끝 정렬 | 양 끝 정렬 |

> 💡 미디어 쿼리 안에서는 개별 요소 대신 **`:root`의 폰트 변수 값만** 바꿨습니다. 그 변수를 쓰는 모든 곳의 크기가 함께 바뀌어서 수정할 곳이 줄었습니다.

#### 모바일 퍼스트를 선택한 이유 (성능 · 초기 로딩)

| 관점 | 데스크톱 퍼스트 (`max-width`) | 모바일 퍼스트 (`min-width`) · 이 프로젝트 |
|---|---|---|
| 모바일에서 적용되는 규칙 | 데스크톱 스타일 위에 모바일용 규칙을 **덮어써서 되돌림** | 기본 규칙만 적용, `min-width` 블록은 조건이 맞지 않아 **적용되지 않음** |
| 스타일 계산 | 같은 요소에 규칙이 여러 겹 쌓여 계산할 양이 늘어남 | 덮어쓸 규칙이 없어 계산할 스타일이 적음 |
| 성능이 낮은 기기 | 가장 느린 기기가 가장 많은 규칙을 처리 | 가장 느린 기기가 가장 적은 규칙을 처리 |
| 콘텐츠 우선순위 | 큰 화면에 맞춘 뒤 덜어냄 | 작은 화면에 꼭 필요한 것부터 배치하고 큰 화면에서 덧붙임 |

CSS 파일 자체는 화면 크기와 관계없이 한 번에 내려받기 때문에 **용량이 줄어드는 것은 아닙니다.** 대신 휴대폰은 조건이 맞지 않는 `min-width` 블록을 적용하지 않으므로, 데스크톱 규칙을 되돌리는 작업 없이 기본 규칙만으로 첫 화면을 그립니다. 처리 능력과 네트워크가 가장 약한 기기가 가장 가벼운 규칙을 처리하는 구조입니다.

초기 로딩을 위해 함께 적용한 것:

| 항목 | 적용 | 효과 |
|---|---|---|
| 스크립트 로딩 | `<script src="js/main.js" defer>` | HTML 파싱을 막지 않고 내려받은 뒤, 파싱이 끝나면 실행 |
| 웹 폰트 | `preconnect` + `display=swap` | 폰트 서버 연결을 미리 열고, 폰트를 받기 전에도 기본 글꼴로 글자를 먼저 표시 |
| 프로필 이미지 | `width` · `height` 지정, `loading="lazy"`, `decoding="async"` | 이미지 자리를 미리 확보해 레이아웃이 밀리지 않게 하고, 화면 아래쪽 이미지는 필요할 때 로드 |
| 외부 라이브러리 | 사용하지 않음 | 프레임워크 · CSS 라이브러리 다운로드 없이 HTML · CSS · JS 3개 파일만 로드 |
| 아이콘 | 이모지 사용 | 아이콘 폰트 · 이미지 파일 추가 요청 없음 |

| 모바일 (375px) | 태블릿 (800px) | 데스크톱 (1280px) |
|:---:|:---:|:---:|
| ![모바일](./screenshots/responsive-mobile.png) | ![태블릿](./screenshots/responsive-tablet.png) | ![데스크톱](./screenshots/responsive-desktop.png) |

> 📸 **증빙:** 개발자 도구 기기 모드의 너비(375 · 800 · 1280)별 화면. 모바일에서만 햄버거 버튼이 나타남 (요구사항: 모바일 퍼스트, 768px · 1024px)
>
> 💡 이 시점의 모바일 화면은 제목이 "코난입니 / 다."로 끊겨 있습니다. 배포 후 발견해 수정했습니다 ([트러블슈팅 8](#트러블슈팅-8-모바일에서-한글-제목이-음절-단위로-줄바꿈됨)).

### 11.2 모바일 메뉴를 숨긴 방법

`display: none` 대신 `opacity` · `visibility` · `transform`으로 숨겼습니다. `display`는 전환 효과(transition)가 적용되지 않아서 메뉴가 갑자기 나타나기 때문입니다.

```css
.nav-menu {                       /* 모바일 기본: 숨김 */
  position: absolute;
  top: var(--header-height);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: opacity var(--transition), transform var(--transition), visibility var(--transition);
}

.nav-menu.active {                /* JS가 active를 붙이면 표시 */
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}
```

햄버거 버튼도 `active`가 붙으면 막대 3개가 ✕ 모양으로 바뀌도록 했습니다 (첫째 · 셋째 막대 회전, 둘째 막대 투명).

### 11.3 시각 효과

| 대상 | hover 시 변화 | 적용 속성 |
|---|---|---|
| 버튼 | 3px 위로 이동, 그림자 강조, 색 변경 | `transform`, `box-shadow`, `background-color` |
| Skills · Projects 카드 | 6px 위로 이동, 그림자 강조 | `transform`, `box-shadow` |
| 다크 모드 버튼 | 20도 회전, 배경 표시 | `transform`, `background-color` |
| 메뉴 · 소셜 링크 | 메인색으로 변경 | `color` |
| 입력 칸 (focus) | 테두리 메인색 + 바깥 빛 | `border-color`, `box-shadow` |

모든 카드에는 기본 `box-shadow: var(--shadow)`를 주고, hover 시 `var(--shadow-hover)`로 바뀌게 했습니다. 다크 모드에서는 그림자 변수도 더 진한 값으로 교체됩니다.

![hover 효과](./screenshots/hover.png)

> 📸 **증빙:** CSS 카드에 마우스를 올렸을 때 카드가 떠오르고 그림자가 진해짐 (요구사항: hover + transition, box-shadow)

---

## 12. 햄버거 메뉴와 부드러운 스크롤

### 12.0 JavaScript 작성 규칙

| 규칙 | 적용 |
|---|---|
| 스크립트 연결 | `<script src="js/main.js" defer>` |
| 변수 선언 | `var` 없이 `const`(바뀌지 않는 값) · `let`(바뀌는 상태)만 사용 |
| 이벤트 연결 | HTML `onclick` 속성 없이 모두 `addEventListener` |
| 스타일 변경 | 인라인 스타일(`style="..."`) 없이 `classList`로 클래스만 조작 |
| 기본 흐름 | ① `querySelector`로 요소 찾기 → ② `addEventListener`로 이벤트 연결 → ③ 상태 변경 → ④ `classList` · `textContent` · `innerHTML`로 화면 반영 |
| 중복 등록 방지 | 이벤트는 페이지 로드 시 **한 번만** 연결. 다시 그려지는 요소에는 직접 연결하지 않음 (아래 표) |

**이벤트 중복 등록을 막은 방법**

| 상황 | 문제가 될 수 있는 것 | 처리 |
|---|---|---|
| 필터 버튼 | `renderProjects()`마다 버튼이 새로 생김 → 렌더링할 때마다 버튼에 연결하면 관리할 리스너가 계속 늘어남 | 부모 `#filter-buttons`에 **한 번만** 연결하는 이벤트 위임 ([17.1](#171-언어별-프로젝트-필터)) |
| 다시 시도 버튼 | 에러 화면을 그릴 때마다 버튼이 새로 생김 | `innerHTML`로 이전 버튼을 통째로 지우고 새 버튼에 1번만 연결 → 버튼 1개당 리스너 1개 |
| 스크롤 애니메이션 | 이미 나타난 요소를 계속 관찰하면 콜백이 반복 실행됨 | 한 번 나타난 요소는 `unobserve`로 관찰 해제 |
| 입력 칸 | 3개 칸에 같은 코드를 따로 쓰면 누락 · 중복이 생기기 쉬움 | `fieldNames.forEach`로 칸마다 정확히 1번씩 연결 |

### 12.1 햄버거 메뉴 토글

```js
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');

let isMenuOpen = false;  // 상태: 메뉴가 열려 있는지

const toggleMenu = () => {
  isMenuOpen = !isMenuOpen;                          // 상태 변경

  navMenu.classList.toggle('active', isMenuOpen);    // 상태에 맞춰 화면 반영
  hamburger.classList.toggle('active', isMenuOpen);
  hamburger.setAttribute('aria-expanded', isMenuOpen);
};

hamburger.addEventListener('click', toggleMenu);
```

`classList.toggle('active', isMenuOpen)`처럼 두 번째 인자로 상태를 넘기면, 상태가 `true`일 때 붙이고 `false`일 때 떼기 때문에 **화면이 항상 상태와 일치**합니다. 메뉴를 열고 닫을 때 `aria-expanded`도 함께 바꿔 화면 읽기 프로그램에 상태를 알렸습니다.

| 메뉴가 열린 화면 (375px) | 코드 |
|:---:|:---:|
| ![메뉴 열림](./screenshots/mobile-menu.png) | ![햄버거 코드](./screenshots/code-hamburger.png) |

> 📸 **증빙:** 햄버거 클릭 시 메뉴가 내려오고 버튼이 ✕로 바뀜, 다시 클릭하면 닫힘 (요구사항: 햄버거 메뉴 토글, `classList.toggle('active')`)

### 12.2 부드러운 스크롤

```js
const anchorLinks = document.querySelectorAll('a[href^="#"]');  // #으로 시작하는 링크만

anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetSection = document.querySelector(link.getAttribute('href'));
    if (!targetSection) return;

    event.preventDefault();                                  // 기본 동작(즉시 점프) 방지
    targetSection.scrollIntoView({ behavior: 'smooth' });    // 부드럽게 이동
    closeMenu();                                             // 모바일 메뉴가 열려 있으면 닫기
  });
});
```

| 확인한 것 |
|---|
| 메뉴 4개, 로고, Hero 버튼 2개 모두 해당 섹션으로 부드럽게 이동 |
| 이동 후 섹션 제목이 고정 헤더에 가려지지 않음 (`scroll-padding-top`) |
| 모바일에서 메뉴 항목을 누르면 이동 후 메뉴가 자동으로 닫힘 |
| GitHub · Email 링크는 선택자(`^="#"`)에서 제외되어 원래대로 동작 |

---

## 13. 스크롤 반응 기능

### 13.1 네비게이션 배경 변경과 스크롤 탑 버튼

```js
const HEADER_SCROLL_POINT = 60;   // 60px 이상 → 헤더 배경 변경
const SCROLL_TOP_POINT = 300;     // 300px 이상 → 스크롤 탑 버튼 표시

const handleScroll = () => {
  const { scrollY } = window;     // 구조분해 할당
  header.classList.toggle('scrolled', scrollY >= HEADER_SCROLL_POINT);
  scrollTopBtn.classList.toggle('show', scrollY >= SCROLL_TOP_POINT);
};

window.addEventListener('scroll', handleScroll);
handleScroll();  // 새로고침 시 이미 스크롤된 위치에서도 바로 반영

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
```

- 헤더는 맨 위에서 배경이 없다가, 60px 이상 내려가면 `.scrolled`가 붙어 반투명 배경 · 그림자 · 배경 흐림(`backdrop-filter`)이 적용됩니다. 그 전까지는 스크롤 시 본문 글자가 메뉴와 겹쳐 보였습니다.
- 기준값을 대문자 상수로 분리해, 값을 바꿀 때 한 줄만 수정하면 되도록 했습니다.

![스크롤 반응 코드](./screenshots/code-scroll.png)

> 📸 **증빙:** 기준값 상수(60, 300)와 `scroll` 이벤트 연결 코드 (요구사항: scroll 이벤트, 스크롤 탑 버튼, 네비게이션 스타일 변경)

### 13.2 스크롤 애니메이션

`scroll` 이벤트는 스크롤 중 매우 자주 발생하기 때문에, 요소가 화면에 들어왔는지 판단하는 일은 **Intersection Observer**에 맡겼습니다. 관찰 대상이 지정한 비율만큼 보일 때만 콜백이 실행됩니다.

```js
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {   // 구조분해 할당
    if (isIntersecting) {
      target.classList.add('visible');
      revealObserver.unobserve(target);               // 한 번 나타난 요소는 관찰 중단
    }
  });
}, { threshold: 0.2 });

revealElements.forEach((element) => revealObserver.observe(element));
```

```css
.reveal         { opacity: 0; transform: translateY(40px); transition: opacity 0.8s ease, transform 0.8s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
```

적용 대상: About 내용, Skills 목록, 문의 폼

![Intersection Observer 코드](./screenshots/code-intersection-observer.png)

> 📸 **증빙:** `threshold: 0.2` 설정과 `unobserve` 처리 (요구사항: 스크롤 애니메이션, threshold 0.2 이상)

---

## 14. 다크 모드와 로컬스토리지

```js
const THEME_KEY = 'theme';
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// 상태: ① 저장된 값 → ② 시스템 설정 → ③ 라이트
let currentTheme = localStorage.getItem(THEME_KEY) || (systemPrefersDark ? 'dark' : 'light');

// 상태 → 화면
const renderTheme = () => {
  const html = document.documentElement;
  const isDark = currentTheme === 'dark';

  html.classList.toggle('dark', isDark);          // 클래스 토글 (CSS html.dark)
  html.setAttribute('data-theme', currentTheme);  // 속성도 함께 맞춤 (CSS [data-theme="dark"])

  themeToggle.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-pressed', isDark);
};

// 이벤트 → 상태 변경 → 저장 → 화면
const toggleTheme = () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, currentTheme);
  renderTheme();
};

themeToggle.addEventListener('click', toggleTheme);
renderTheme();  // 페이지를 열 때 저장된 테마로 한 번 그리기
```

| 단계 | 동작 |
|---|---|
| 이벤트 | 🌙 / ☀️ 버튼 `click` |
| 상태 변경 | `currentTheme`: `'light'` ↔ `'dark'` |
| 상태 유지 | `localStorage.setItem('theme', currentTheme)` |
| 화면 업데이트 | `renderTheme()` → `html.classList.toggle('dark', isDark)` + `data-theme` 속성 갱신, 버튼 아이콘 · `aria-pressed` 변경 → CSS 변수 세트 교체 |

화면을 그리는 코드를 `renderTheme()` 하나로 모아서, **처음 열 때와 버튼을 누를 때 같은 함수**를 호출하도록 했습니다. `classList.toggle`의 두 번째 인자에 상태(`isDark`)를 넘겨, 클래스가 상태와 항상 일치하게 했습니다.

![다크 모드](./screenshots/dark-desktop.png)

> 📸 **증빙:** 다크 모드 전환 후 화면. 버튼 아이콘이 ☀️로 바뀜 (요구사항: 다크 모드 토글)

| 로컬스토리지 저장값 | 코드 |
|:---:|:---:|
| ![로컬스토리지](./screenshots/localstorage.png) | ![다크 모드 코드](./screenshots/code-darkmode.png) |

> 📸 **증빙:** 개발자 도구 → 응용 프로그램 → 로컬 저장소에 `theme: dark` 저장. 새로고침 후에도 다크 모드 유지 (요구사항: 로컬스토리지 상태 유지)

---

## 15. 폼 유효성 검사

### 15.1 검사 규칙과 상태

```js
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 검사 규칙: 문제가 있으면 에러 문장, 없으면 ''
const validators = {
  name: (value) => (value === '' ? '이름을 입력해주세요.' : ''),
  email: (value) => {
    if (value === '') return '이메일을 입력해주세요.';
    if (!EMAIL_PATTERN.test(value)) return '올바른 이메일 형식이 아니에요. (예: conan@email.com)';
    return '';
  },
  message: (value) => (value === '' ? '메시지를 입력해주세요.' : ''),
};

// 상태: 칸별 에러 메시지
const formErrors = { name: '', email: '', message: '' };
```

| 입력 | 결과 |
|---|---|
| 빈칸으로 제출 | 세 칸 모두 아래에 에러 메시지 + 빨간 테두리, 첫 번째 오류 칸으로 포커스 이동 |
| 공백만 입력 (`"   "`) | `trim()` 후 빈칸으로 처리 → 에러 |
| 이메일 `abc`, `conan@email` | "올바른 이메일 형식이 아니에요." |
| 에러가 표시된 칸을 수정 | `input` 이벤트로 실시간 재검사 → 올바르면 즉시 에러 제거 |
| 모두 정상 입력 | `"○○님, 메시지가 전송되었어요!"` 성공 메시지 + `reset()`으로 입력 칸 비움 |

### 15.2 제출 처리

```js
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();  // 페이지 새로고침(기본 동작) 방지

  const invalidFields = fieldNames.filter((fieldName) => !validateField(fieldName));

  if (invalidFields.length > 0) {
    document.querySelector(`#${invalidFields[0]}`).focus();
    return;
  }

  const name = document.querySelector('#name').value.trim();
  successMessage.textContent = `${name}님, 메시지가 전송되었어요! 곧 답장 드릴게요. 🕵️`;
  contactForm.reset();
});
```

- `preventDefault()`를 넣기 전에는 제출 시 페이지가 새로고침되며 주소에 `?name=&email=&message=`가 붙었습니다 ([트러블슈팅 5](#트러블슈팅-5-폼-제출-시-주소에-nameemailmessage가-붙음)).
- 에러 메시지는 `textContent`로 각 입력 칸 바로 아래 `<p class="error-message">`에 표시합니다.
- 칸 이름 목록(`Object.keys(validators)`)을 `forEach`로 순회해 세 칸에 같은 `input` 이벤트를 연결했습니다.

### 15.3 메시지 접근성

```html
<input type="email" id="email" name="email" aria-describedby="email-error">
<p class="error-message" id="email-error"></p>

<p class="success-message" id="success-message" role="status"></p>
```

| 속성 | 효과 |
|---|---|
| `aria-describedby="email-error"` | 입력 칸에 포커스하면 화면 읽기 프로그램이 칸 이름과 함께 **아래 에러 메시지까지** 읽어 줌 |
| `aria-invalid` (JS) | 검사 결과에 따라 `true` · `false`로 바꿔 "잘못된 입력" 상태를 전달 |
| `role="status"` | 성공 메시지가 나타나면 현재 읽던 내용을 끊지 않고 이어서 알려 줌 |
| 포커스 이동 (JS) | 제출 실패 시 첫 번째 오류 칸으로 포커스를 옮겨 바로 수정할 수 있게 함 |

![폼 제출 코드](./screenshots/code-form.png)

> 📸 **증빙:** `event.preventDefault()`, `filter`로 오류 칸 추출, 템플릿 리터럴 성공 메시지 (요구사항: 필수값 · 이메일 검증, 에러 메시지, preventDefault, 성공 메시지)
>
> 🎬 폼 검사 동작(에러 · 성공 화면)은 발표 시 배포 사이트에서 직접 시연합니다.

---

## 16. GitHub API 연동

### 16.1 상태 설계

```js
const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

const projectsState = {
  status: 'idle',     // 'loading' | 'success' | 'error' | 'empty'
  repos: [],
  errorMessage: '',
  filter: 'all',      // 보너스: 언어 필터
};
```

| 상태 | 조건 | 화면 |
|---|---|---|
| `loading` | 요청 시작 | 스피너 + "프로젝트를 불러오는 중..." |
| `success` | 응답 성공, 표시할 저장소 1개 이상 | 프로젝트 카드 (`article`) 목록 |
| `empty` | 응답 성공, 표시할 저장소 0개 | "📭 표시할 프로젝트가 없습니다." |
| `error` | 네트워크 오류, 403, 그 외 실패 응답 | "프로젝트를 불러올 수 없습니다." + 원인 + **다시 시도** 버튼 |

**상태 항목별 책임**

| 항목 | 누가 바꾸나 | 무엇을 결정하나 |
|---|---|---|
| `status` | `fetchProjects()` | 상태 메시지 영역에 무엇을 그릴지 (스피너 / 에러 / 빈 메시지 / 없음), 필터 버튼을 보여줄지 |
| `repos` | `fetchProjects()` (응답 성공 시) | 카드로 만들 원본 데이터, 필터 버튼의 언어 목록 |
| `errorMessage` | `fetchProjects()`의 `catch` | 에러 화면에 표시할 원인 |
| `filter` | 필터 버튼 클릭, 새 데이터 수신 시 `'all'`로 초기화 | `repos` 중 어떤 카드를 보여줄지 |

네 값을 한 객체에 모으고 화면은 `renderProjects()` 한 곳에서만 바꾸도록 했습니다. 상태를 바꾸는 곳(요청 · 클릭)과 그리는 곳이 분리되어, 예를 들어 필터가 선택된 상태에서 에러가 나도 "에러 화면에 필터 버튼이 남는" 식의 어긋남이 생기지 않습니다.

### 16.2 fetch · async/await · try/catch

```js
async function fetchProjects() {
  projectsState.status = 'loading';
  renderProjects();

  try {
    const response = await fetch(API_URL);

    if (response.status === 403) {
      throw new Error('GitHub 요청 한도(시간당 60회)를 넘었어요. 잠시 후 다시 시도해주세요. (403)');
    }
    if (!response.ok) {
      throw new Error(`GitHub 응답 오류가 발생했어요. (${response.status})`);
    }

    const data = await response.json();
    const repos = data.filter((repo) => !repo.fork && !HIDDEN_REPOS.includes(repo.name));

    projectsState.repos = repos;
    projectsState.status = repos.length > 0 ? 'success' : 'empty';
  } catch (error) {
    projectsState.status = 'error';
    projectsState.errorMessage = error.message;
  }

  renderProjects();
}
```

| 응답 상황 | 판별 | 결과 상태 | 화면 |
|---|---|---|---|
| 네트워크 끊김 · 서버 응답 없음 | `fetch`가 예외 발생 → `catch` | `error` | 브라우저 오류 메시지 + 다시 시도 |
| 요청 한도 초과 | `response.status === 403` → `throw` | `error` | "요청 한도(시간당 60회)를 넘었어요 (403)" + 다시 시도 |
| 그 외 실패 (404, 500 등) | `!response.ok` → `throw` | `error` | "응답 오류 (상태 코드)" + 다시 시도 |
| 성공, 표시할 저장소 있음 | `repos.length > 0` | `success` | 필터 버튼 + 카드 목록 |
| 성공, 표시할 저장소 없음 | `repos.length === 0` | `empty` | "표시할 프로젝트가 없습니다." |

- `fetch`는 404 · 403 같은 실패 응답에도 예외를 던지지 않기 때문에, `response.ok`와 `response.status`를 직접 확인해 `throw`로 `catch`에 넘겼습니다.
- 레이트 리밋(403)은 원인을 알 수 있도록 별도 메시지로 안내합니다.
- 에러 화면의 **다시 시도** 버튼은 `fetchProjects`를 다시 호출합니다.

![fetch 코드](./screenshots/code-fetch.png)

> 📸 **증빙:** `async/await`, 403 · `response.ok` 확인, `try/catch`, 상태 변경 후 `renderProjects()` (요구사항: fetch + async/await, try/catch, 403 에러 UI)

### 16.3 카드 렌더링 (map · 구조분해 할당 · 템플릿 리터럴)

```js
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

projectsGrid.innerHTML = visibleRepos.map(createProjectCard).join('');
```

| 사용한 문법 | 역할 |
|---|---|
| 구조분해 할당 | 저장소 객체(80개 이상 속성)에서 카드에 필요한 6개만 매개변수에서 바로 추출 |
| 템플릿 리터럴 | 카드 HTML을 문자열로 만들면서 `${}`로 값 삽입 |
| `map` | 저장소 배열 → 카드 HTML 배열로 변환, `join('')`으로 하나의 문자열로 합침 |
| `filter` | 포크 저장소와 연습용 저장소(`HIDDEN_REPOS`) 제외 |
| `escapeHTML` | `innerHTML`에 넣기 전 `<`, `>`, `&`, `"`, `'`를 치환해 의도치 않은 HTML 해석 방지 |

**변환 전후 데이터 예시**

```js
// ① API 응답 (저장소 1개, 일부만 표시)
{ "name": "element-quiz", "fork": false, "language": "Python",
  "description": null, "stargazers_count": 0,
  "updated_at": "2026-11-12T...", "html_url": "https://github.com/kangyerimi/element-quiz", ... }

// ② filter: fork가 false이고 숨김 목록에 없으므로 통과
// ③ map(createProjectCard): 필요한 6개 값만 꺼내 HTML 문자열로 변환
'<article class="project-card">
   <h3 class="project-title">element-quiz</h3>
   <p class="project-desc">설명이 아직 없어요.</p>          ← description이 null이면 기본 문구
   <ul class="project-meta"><li>💻 Python</li><li>⭐ 0</li><li>🕒 2026. 11. 12.</li></ul>
   <a href="https://github.com/kangyerimi/element-quiz" ...>GitHub에서 보기 →</a>
 </article>'

// ④ join('') → 카드 문자열을 하나로 합쳐 projectsGrid.innerHTML에 한 번에 넣음
```

카드 하나를 만드는 일을 `createProjectCard(저장소) → HTML` 함수 하나에 맡겨, 같은 입력이면 항상 같은 카드가 나오도록 했습니다. React에서 데이터를 props로 받아 화면 조각을 반환하는 컴포넌트와 같은 역할입니다.

### 16.4 상태별 화면 검증

성공 응답만 받으면 나머지 상태를 확인할 수 없어서, 상태를 강제로 만드는 테스트 스위치를 두었습니다. 확인 후에는 `''`로 되돌렸습니다.

```js
const TEST_MODE = '';  // '' 평소 / 'loading' 로딩 고정 / 'error' 강제 에러 / 'empty' 빈 목록
```

| 🔄 로딩 | ❌ 에러 (다시 시도 버튼) | 📭 빈 상태 |
|:---:|:---:|:---:|
| ![로딩](./screenshots/projects-loading.png) | ![에러](./screenshots/projects-error.png) | ![빈 상태](./screenshots/projects-empty.png) |

> 📸 **증빙:** `TEST_MODE`를 `loading` · `error` · `empty`로 바꿔 확인한 상태별 UI (요구사항: 로딩 · 에러 · 빈 상태 UI 표현)
>
![성공 상태](./screenshots/projects-success.png)

> 📸 **증빙:** 성공 상태. 언어 필터 버튼과 저장소 카드 4개(`article`)가 그려짐 (요구사항: 성공 상태 카드 리스트 렌더링)

---

## 17. 보너스 과제

### 17.1 언어별 프로젝트 필터

```js
// 언어 목록: map으로 언어만 추출 → Set으로 중복 제거 → 맨 앞에 'all'
const languages = ['all', ...new Set(repos.map(getLanguage))];

// 선택된 언어의 저장소만 표시
const visibleRepos = filter === 'all'
  ? repos
  : repos.filter((repo) => getLanguage(repo) === filter);

// 이벤트 위임: 다시 그려지는 버튼 대신 부모 요소에 한 번만 연결
filterButtons.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;

  projectsState.filter = button.dataset.filter;   // 상태 변경
  renderProjects();                               // 다시 렌더링
});
```

- 필터 버튼은 `renderProjects()`가 실행될 때마다 새로 만들어지므로, 버튼마다 이벤트를 연결하지 않고 **부모 요소(`#filter-buttons`)에 이벤트 위임**을 사용했습니다.
- 버튼의 언어 값은 `data-filter` 속성에 저장하고 `dataset.filter`로 읽었습니다.
- 선택된 버튼에는 `.active` 클래스와 `aria-pressed="true"`를 적용했습니다.

| 클릭 이벤트 | filter · map |
|:---:|:---:|
| ![필터 클릭 코드](./screenshots/code-filter.png) | ![filter map 코드](./screenshots/code-filter-map.png) |

> 📸 **증빙:** 필터 클릭 → `projectsState.filter` 변경 → `renderProjects()`, `filter()`로 선택 언어만 골라 `map()`으로 카드 생성 (요구사항: 보너스 프로젝트 필터링, array.filter())
>
> 🎬 필터 동작은 발표 시 배포 사이트에서 직접 시연합니다.

### 17.2 타이핑 효과

```js
const TYPING_TEXT = heroDesc.textContent;
const TYPING_SPEED = 120;

const typeText = (index = 0) => {
  heroDesc.textContent = TYPING_TEXT.slice(0, index);
  if (index < TYPING_TEXT.length) {
    setTimeout(() => typeText(index + 1), TYPING_SPEED);
  }
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion) {
  heroDesc.classList.add('typing');   // CSS ::after로 깜빡이는 커서 표시
  typeText();
}
```

- Hero 소개 문구 "내 이름은 코난, 탐정이죠."를 120ms 간격으로 한 글자씩 표시합니다.
- 운영체제에서 **움직임 줄이기**를 켠 사용자(`prefers-reduced-motion: reduce`)에게는 효과 없이 문장을 바로 보여줍니다.

![타이핑 효과](./screenshots/dark.png)

> 📸 **증빙:** 소개 문구 끝의 빨간 커서(`|`)가 타이핑 효과의 커서 (요구사항: 보너스 타이핑 효과)

### 17.3 시스템 다크 모드 감지

```js
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
let currentTheme = localStorage.getItem(THEME_KEY) || (systemPrefersDark ? 'dark' : 'light');
```

저장된 설정이 없는 첫 방문자는 운영체제의 다크 모드 설정을 따르고, 한 번 버튼을 누른 뒤에는 저장된 설정이 우선합니다.

---

## 18. 상태 → 렌더링 흐름 정리

과제 요구사항은 3가지 이상이며, 6가지 흐름을 구현했습니다.

| # | 기능 | 이벤트 | 상태 변경 | 화면 업데이트 |
|---|---|---|---|---|
| 1 | 다크 모드 | 🌙 버튼 `click` | `currentTheme`: light ↔ dark (+ localStorage) | `classList.toggle('dark')` + `data-theme` → CSS 변수 세트 교체 |
| 2 | GitHub API | 페이지 로드, 다시 시도 `click` | `status`: loading → success / error / empty | 스피너 / 카드 / 에러 + 버튼 / 빈 메시지 |
| 3 | 폼 검사 | `submit`, `input` | `formErrors`: 칸별 에러 문장 | 에러 메시지 `textContent`, `.invalid` 테두리 |
| 4 | 언어 필터 | 필터 버튼 `click` | `filter`: all → 언어 | `filter()`로 고른 카드만 다시 렌더링 |
| 5 | 햄버거 메뉴 | ☰ `click` | `isMenuOpen`: false ↔ true | `.active` → 메뉴 표시, ☰ → ✕ |
| 6 | 스크롤 반응 | `scroll` | `scrollY` 값 | `.scrolled` 헤더 배경, `.show` 탑 버튼 |

```mermaid
flowchart LR
  A["👆 이벤트<br/>click · submit · input · scroll · 페이지 로드"] --> B["📦 상태 변경<br/>currentTheme · formErrors<br/>projectsState · isMenuOpen"]
  B --> C["🎨 렌더 함수<br/>renderTheme()<br/>renderFieldError()<br/>renderProjects()"]
  C --> D["🖥 DOM 업데이트<br/>classList · textContent<br/>innerHTML · 속성"]
  B -. 다크 모드만 .-> E[("💾 localStorage")]
  E -. 페이지 로드 시 복원 .-> B
```

```mermaid
stateDiagram-v2
  [*] --> loading: 페이지 로드 / 다시 시도
  loading --> success: 응답 성공, 저장소 1개 이상
  loading --> empty: 응답 성공, 저장소 0개
  loading --> error: 네트워크 오류 · 403 · 실패 응답
  error --> loading: 다시 시도 클릭
  success --> success: 필터 클릭 (filter 변경)
```

모든 흐름에서 **상태를 먼저 바꾸고, 화면은 상태를 보고 다시 그리는** 순서를 지켰습니다. 특히 2 · 4번은 `renderProjects()` 하나가 상태 전체를 보고 Projects 섹션을 처음부터 다시 그립니다. 이 구조는 React의 "state가 바뀌면 컴포넌트를 다시 렌더링한다"는 흐름과 같습니다.

---

## 19. GitHub Pages 배포

### 19.1 저장소 생성과 업로드

저장소 이름을 `kangyerimi.github.io`(사용자 사이트 형식)로 만들어 루트 주소 `https://kangyerimi.github.io/`로 배포되도록 했습니다.

```powershell
git init
git add .
git commit -m "코난 포트폴리오 첫 업로드"
git branch -M main
git remote add origin https://github.com/kangyerimi/kangyerimi.github.io.git
git push -u origin main
```

```
Enumerating objects: 9, done.
Writing objects: 100% (9/9), 26.18 KiB | 8.73 MiB/s, done.
To https://github.com/kangyerimi/kangyerimi.github.io.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

첫 push 때 브라우저에서 GitHub 로그인 후 Git Credential Manager를 승인했고, 이후에는 `git add` → `git commit` → `git push`로 반영했습니다.

### 19.2 Pages 설정

![GitHub Pages](./screenshots/github-pages.png)

> 📸 **증빙:** Settings → Pages에 `Your site is live at https://kangyerimi.github.io/`, Branch `main` / `/ (root)` (요구사항: GitHub Pages 배포)

> 💡 사용자 사이트 저장소(`아이디.github.io`)는 Pages가 `main` / `/ (root)`로 자동 설정되어 있어서 **Save 버튼이 비활성화**되어 있었습니다 ([트러블슈팅 7](#트러블슈팅-7-github-pages-설정에서-save-버튼이-눌리지-않음)).

### 19.3 배포 후 확인

| 📱 모바일 (375px) | 🌙 다크 모드 |
|:---:|:---:|
| <img src="./screenshots/mobile.png" alt="모바일 화면" width="300"> | ![다크 모드](./screenshots/dark.png) |

> 📸 **증빙:** 제출용 모바일 · 다크 모드 화면. 모바일 제목이 "안녕하세요, / 코난입니다."로 단어 단위 줄바꿈 (요구사항: 데스크톱 · 모바일 · 다크 모드 스크린샷)

배포 URL에서 반응형 레이아웃, 햄버거 메뉴, 다크 모드 유지, 부드러운 스크롤, 헤더 배경 변경, 스크롤 탑 버튼, 스크롤 애니메이션, GitHub API 카드 · 필터, 폼 검사, 타이핑 효과를 다시 확인했습니다. GitHub Pages는 파일 이름의 대소문자를 구분하므로, 이미지 경로는 모두 소문자로 맞췄습니다.

---

## 20. 트러블슈팅

### 트러블슈팅 1: Live Server의 Go Live 버튼이 보이지 않음

| 단계 | 내용 |
|---|---|
| **문제** | Live Server 설치 후 VS Code 오른쪽 아래에 `Go Live` 버튼이 표시되지 않음 |
| **원인** | 확장 프로그램 설치 직후 상태 표시줄에 아직 반영되지 않음 |
| **해결** | `index.html` 오른쪽 클릭 → **Open with Live Server**로 실행 → 이후 `Go Live` 버튼도 표시됨 |
| **배운 점** | 같은 기능을 실행하는 경로는 여러 개다. 버튼이 없으면 메뉴나 명령 팔레트(`Ctrl + Shift + P`)를 확인한다 |

### 트러블슈팅 2: 프로필 이미지가 표시되지 않음

| 단계 | 내용 |
|---|---|
| **문제** | About 섹션에 프로필 이미지 대신 깨진 이미지 아이콘과 alt 텍스트가 표시됨 |
| **원인** | `src="images/profile.jpg"`와 실제 파일 이름 · 확장자가 일치하지 않음 |
| **해결** | VS Code 탐색기에서 실제 파일 이름을 확인하고 코드와 일치시킴 |
| **배운 점** | 이미지가 안 보일 때 alt 텍스트가 대신 표시되는 것을 직접 확인했다. 배포 환경은 대소문자까지 구분하므로 파일 이름은 영어 소문자로 통일한다 |

### 트러블슈팅 3: 코드 수정 중 `</html>`이 문서 위쪽으로 이동

| 단계 | 내용 |
|---|---|
| **문제** | 코드를 지우고 다시 붙이는 과정에서 `<html lang="ko">` 바로 아래에 `</html>`이 들어감 |
| **원인** | 닫는 태그가 문서 중간에 있어 `<head>`, `<body>`가 `<html>` 밖에 놓인 구조가 됨 |
| **해결** | 위쪽 `</html>`을 삭제하고 `</body>` 다음 줄, 문서 맨 끝에만 두도록 수정 |
| **배운 점** | 브라우저는 잘못된 HTML도 어느 정도 보정해서 보여주기 때문에, 화면만 보고는 구조 오류를 놓치기 쉽다. 여는 태그와 닫는 태그의 짝을 확인한다 |

```html
<!-- 수정 전 -->
<!DOCTYPE html>
<html lang="ko">
</html>
<head>
```

### 트러블슈팅 4: 햄버거 버튼이 보이지 않음

| 단계 | 내용 |
|---|---|
| **문제** | 375px 기기 모드에서 햄버거 버튼(☰)이 표시되지 않음 |
| **원인 가설** | ① 미디어 쿼리 기준 너비 문제 ② HTML에 버튼이 없음 ③ CSS가 적용되지 않음 |
| **확인** | ① 기기 모드 너비 375px 확인 → 정상 ② `index.html`에서 `hamburger` 검색 → 버튼 존재 ③ `style.css`에 HTML 전체를 붙여넣어 **CSS 파일 내용이 HTML로 덮어써진** 상태였음 |
| **원리** | 햄버거 버튼의 막대 3개는 내용이 없는 `<span>`이라서, CSS로 크기(`height: 3px`)와 배경색을 주지 않으면 화면에 아무것도 그려지지 않음 |
| **해결** | `style.css`를 CSS 전체 코드로 복구 → 강력 새로고침(`Ctrl + Shift + R`) → ☰ 표시 |
| **배운 점** | 붙여넣기 전에 **편집기 탭의 파일 이름**을 확인하는 습관이 필요하다. 원인을 하나씩 지워 가며 확인하니 범위가 빠르게 좁혀졌다 |

### 트러블슈팅 5: 폼 제출 시 주소에 `?name=&email=&message=`가 붙음

| 단계 | 내용 |
|---|---|
| **문제** | JavaScript 작성 전 Send 버튼을 누르자 페이지가 새로고침되고 주소가 `index.html?name=&email=&message=#skills`로 바뀜 |
| **원인** | `<form>`의 기본 동작은 입력값을 쿼리 문자열로 붙여 페이지를 다시 요청하는 것 (GET 방식) |
| **해결** | `submit` 이벤트에서 `event.preventDefault()`로 기본 동작을 막고, JavaScript로 검사 후 성공 메시지만 표시 |
| **배운 점** | 링크 이동, 폼 제출처럼 브라우저가 기본으로 하는 동작이 있고, 직접 처리하려면 먼저 막아야 한다 |

### 트러블슈팅 6: Edge 개발자 도구에서 Application 패널을 찾지 못함

| 단계 | 내용 |
|---|---|
| **문제** | 로컬스토리지 저장값을 확인하려 했으나 `애플리케이션` 탭이 보이지 않음 |
| **원인** | 한국어 Edge에서는 패널 이름이 **응용 프로그램**으로 표시되고, 기본 탭 목록에 없음 |
| **해결** | 개발자 도구 상단 `+`(추가 도구) → **응용 프로그램** → 저장소 → 로컬 저장소 → `http://127.0.0.1:5500` |
| **대안** | 콘솔에서 `localStorage.getItem('theme')` 실행 → `'dark'` 확인 |
| **배운 점** | 같은 Chromium 기반이라도 브라우저와 언어 설정에 따라 메뉴 이름이 다르다 |

### 트러블슈팅 7: GitHub Pages 설정에서 Save 버튼이 눌리지 않음

| 단계 | 내용 |
|---|---|
| **문제** | Settings → Pages에서 Branch를 고르고 Save를 누르려 했으나 버튼이 비활성화되어 있음 |
| **원인** | 저장소 이름이 `kangyerimi.github.io`(사용자 사이트)라서 `main` / `/ (root)` 배포가 이미 자동 설정되어 있었음 → 바꿀 값이 없어 비활성화 |
| **확인** | 같은 화면 상단에 `Your site is live at https://kangyerimi.github.io/` 표시, 배포 URL 접속 정상 |
| **배운 점** | 사용자 사이트 저장소는 별도 설정 없이 바로 배포된다. 버튼이 비활성화된 이유가 "이미 적용됨"일 수도 있다 |

### 트러블슈팅 8: 모바일에서 한글 제목이 음절 단위로 줄바꿈됨

| 단계 | 내용 |
|---|---|
| **문제** | 375px 화면에서 Hero 제목이 `안녕하세요, 코난입니` / `다.`처럼 단어 중간에서 끊김 |
| **원인** | CSS의 기본 줄바꿈 규칙(`word-break: normal`)은 한글을 **음절(글자) 단위**로 줄바꿈함. 제목 글자가 커서 한 줄에 다 들어가지 않으면 마지막 글자만 다음 줄로 넘어감 |
| **확인** | README용 최종 스크린샷을 정리하다가 모바일 화면에서 발견. 데스크톱 · 태블릿은 한 줄에 들어가서 드러나지 않았음 |
| **해결** | `body`에 `word-break: keep-all` 추가 → 띄어쓰기 기준으로만 줄바꿈 → `안녕하세요,` / `코난입니다.` → 커밋 후 재배포, 배포 URL 375px에서 재확인 |
| **배운 점** | 반응형은 레이아웃만이 아니라 **글자가 어떻게 끊기는지**까지 확인해야 한다. 가장 좁은 화면을 기준으로 마지막에 한 번 더 점검하는 습관이 필요하다 |

```css
body {
  /* ... */
  word-break: keep-all;   /* 한글을 단어 단위로 줄바꿈 */
}
```

---

### 트러블슈팅 9: 화면에 `!-- 언어별 필터 버튼이 들어갈 자리 (보너스) -->` 글자가 노출됨

| 단계 | 내용 |
|---|---|
| **문제** | 배포 사이트 Projects 섹션의 필터 버튼 위에 주석 문장이 그대로 보임 |
| **원인** | 주석을 붙여넣으면서 맨 앞 `<`가 빠져 `!-- ... -->`가 됨. `<!--`로 시작하지 않으면 브라우저는 주석이 아니라 일반 텍스트로 처리 |
| **해결** | `<!-- 언어별 필터 버튼이 들어갈 자리 (보너스) -->`로 수정 후 재배포 |
| **배운 점** | 주석은 화면에 보이지 않는다는 전제 때문에 오히려 오류를 놓치기 쉽다. 배포 후 실제 화면에서 섹션별로 한 번 더 확인한다 |

---

## 21. 검증 방법 요약

| 항목 | 검증 방법 | 확인한 것 | 증거 위치 |
|---|---|---|---|
| 개발 환경 | `git --version`, Live Server 실행 | Git 2.56.1, `127.0.0.1:5500` 실시간 반영 | [2장](#2-실행-환경), [8.3](#83-css--js-연결-확인) |
| CSS · JS 연결 | 테스트용 제목 색, 콘솔 출력 | 외부 파일 연결 정상 | [8.3](#83-css--js-연결-확인) |
| 시맨틱 구조 | CSS 없이 화면 확인, 라벨 클릭 | 섹션 순서, label for-id 포커스 | [8장](#8-html-구조-시맨틱-마크업) |
| 다크 모드 변수 | `data-theme="dark"` 직접 추가 | CSS 수정 없이 색 세트 교체 | [9.2](#92-다크-모드-변수-data-themedark) |
| Flexbox · Grid | 창 너비 축소 | 로고 왼쪽 · 메뉴 오른쪽, 카드 칸 수 자동 변화 | [10장](#10-레이아웃-flexbox--grid) |
| 반응형 | 기기 모드 375 / 800 / 1280px | 햄버거 표시 여부, 레이아웃 전환 | [11장](#11-반응형-디자인) |
| hover | 버튼 · 카드에 마우스 올리기 | 이동 · 그림자 · 색 전환 | [11.3](#113-시각-효과) |
| 햄버거 메뉴 | 375px에서 클릭 두 번, 메뉴 항목 클릭 | 열림 · 닫힘, ✕ 전환, 이동 후 자동 닫힘 | [12.1](#121-햄버거-메뉴-토글) |
| 부드러운 스크롤 | 메뉴 · 로고 · Hero 버튼 클릭 | 부드러운 이동, 헤더에 제목 안 가려짐 | [12.2](#122-부드러운-스크롤) |
| 스크롤 반응 | 60px · 300px 전후로 스크롤 | 헤더 배경, 탑 버튼 표시 · 클릭 | [13.1](#131-네비게이션-배경-변경과-스크롤-탑-버튼) |
| 스크롤 애니메이션 | 새로고침 후 천천히 스크롤 | About · Skills · 폼이 아래에서 나타남 | [13.2](#132-스크롤-애니메이션) |
| 다크 모드 유지 | 전환 후 `F5`, 응용 프로그램 탭 | `theme: dark` 저장, 새로고침 후 유지 | [14장](#14-다크-모드와-로컬스토리지) |
| 테마 클래스 토글 | 전환 후 요소 탭에서 `<html>` 확인 | `class="dark"` · `data-theme="dark"` 추가 / 라이트 전환 시 클래스 제거 | [14장](#14-다크-모드와-로컬스토리지) |
| 폼 검사 | 빈칸 · 공백 · `abc` · 정상 입력 | 칸별 에러, 실시간 재검사, 주소 변화 없음, 성공 메시지 | [15장](#15-폼-유효성-검사) |
| API 상태 | `TEST_MODE` 4가지, 다시 시도 클릭 | 로딩 · 성공 · 에러 · 빈 상태 UI | [16.4](#164-상태별-화면-검증) |
| 언어 필터 | 전체 · Python · Dockerfile 클릭 | 선택 언어 카드만 표시, 버튼 강조 | [17.1](#171-언어별-프로젝트-필터) |
| 한글 줄바꿈 | 375px에서 Hero 제목 확인 | 단어 단위 줄바꿈 | [트러블슈팅 8](#트러블슈팅-8-모바일에서-한글-제목이-음절-단위로-줄바꿈됨) |
| 배포 | 배포 URL, 휴대폰 접속 | 전체 기능 동일하게 동작 | [19장](#19-github-pages-배포) |

---

## 22. 개념 정리

### 22.1 시맨틱 태그를 사용하는 이유

`div`는 의미가 없는 범용 상자이고, `header` · `nav` · `main` · `section` · `article` · `footer`는 **영역의 역할**을 태그 이름으로 드러냅니다. 화면 읽기 프로그램은 이 정보로 영역을 건너뛰며 탐색하고, 검색엔진은 핵심 내용을 구분합니다. 이 프로젝트는 "방문자가 나를 알아가는 순서"를 기준으로 섹션을 배치하고, 독립적으로 의미가 완성되는 프로젝트 카드만 `article`로 구분했습니다.

### 22.2 Flexbox와 Grid의 차이

| 구분 | Flexbox | Grid |
|---|---|---|
| 차원 | 1차원 (한 줄) | 2차원 (행 + 열) |
| 크기 기준 | 내용 중심 (아이템 크기에 맞춰 흘림) | 레이아웃 중심 (칸을 먼저 정하고 채움) |
| 선택 기준 | 메뉴처럼 한 줄로 정렬하고 간격을 나눌 때 | 같은 크기의 카드를 격자로 배치할 때 |

### 22.3 querySelector → addEventListener 흐름

```js
const button = document.querySelector('#theme-toggle');   // ① 요소 선택
button.addEventListener('click', toggleTheme);            // ② 이벤트 연결
// ③ 클릭되면 toggleTheme 실행 → 상태 변경 → classList · 속성 · textContent로 DOM 변경
```

`querySelector`는 CSS 선택자로 요소 하나를, `querySelectorAll`은 조건에 맞는 요소 전체(NodeList)를 가져옵니다. `addEventListener`는 HTML과 JavaScript를 분리한 채 하나의 요소에 여러 동작을 연결할 수 있어 `onclick` 속성 대신 사용했습니다.

### 22.4 ES6+ 문법과 배열 메서드

| 문법 | 필요한 이유 | 이 프로젝트에서 |
|---|---|---|
| `const` / `let` | 블록 범위, 재할당 여부를 코드로 표현 (`var`의 재선언 · 호이스팅 혼란 방지) | 요소는 `const`, 상태는 `let` |
| 화살표 함수 | 짧은 함수, 콜백 전달이 간결 | `toggleMenu`, `filter((repo) => ...)` |
| 템플릿 리터럴 | 문자열 안에 값 삽입, 여러 줄 HTML 작성 | 프로젝트 카드, 성공 메시지 |
| 구조분해 할당 | 객체에서 필요한 값만 이름 그대로 추출 | `{ scrollY }`, `{ isIntersecting, target }`, 카드 매개변수 |
| `map` | 배열의 각 요소를 변환한 **새 배열** 생성 | 저장소 → 카드 HTML, 저장소 → 언어 목록 |
| `filter` | 조건에 맞는 요소만 남긴 **새 배열** 생성 | 포크 · 숨김 저장소 제외, 언어 필터, 오류 칸 추출 |
| `forEach` | 각 요소에 같은 작업 실행 (반환값 없음) | 링크 · 입력 칸 이벤트 연결, 관찰 대상 등록 |

### 22.5 fetch와 async/await

`fetch`는 네트워크 요청을 보내고 **Promise**(나중에 결과를 주겠다는 약속)를 반환합니다. `async` 함수 안에서 `await`를 쓰면 응답이 올 때까지 기다렸다가 다음 줄을 실행하므로, 비동기 코드를 위에서 아래로 읽히게 작성할 수 있습니다. 요청 전에는 `loading`, 결과에 따라 `success` · `empty` · `error`로 상태를 바꾸고 그때마다 `renderProjects()`로 UI를 다시 그렸습니다.

### 22.6 이벤트 → 상태 변경 → DOM 업데이트

하나의 기능은 **무슨 일이 일어났는가(이벤트)**, **그래서 무엇을 기억해야 하는가(상태)**, **기억한 대로 화면을 어떻게 보여줄 것인가(렌더링)** 로 나눌 수 있습니다. DOM을 이벤트 처리 코드 곳곳에서 직접 고치지 않고 상태를 거쳐 렌더 함수에서만 바꾸면, 화면이 상태와 어긋나지 않습니다. 이 프로젝트의 `renderTheme()`, `renderFieldError()`, `renderProjects()`가 그 역할을 하며, React에서는 이 렌더링 과정을 라이브러리가 대신 해줍니다.

---

## 23. 배운 점과 향후 개선

### 23.1 배운 점

#### 낯선 단어에서 시작한 과제

과제를 처음 받았을 때는 '브라우저'가 어디를 말하는지, 가입 이메일을 어디서 확인하는지부터 물어봐야 했습니다. HTML, CSS, JavaScript는 그저 세 개의 낯선 이름이었습니다. 그런데 한 단계씩 쌓아 가다 보니, 세 언어가 각자 맡은 일이 분명하다는 것이 보이기 시작했습니다. 구조는 HTML이, 모습은 CSS가, 움직임은 JavaScript가 맡고, 세 파일을 나눠 둔 덕분에 문제가 생겨도 어디를 봐야 하는지 알 수 있었습니다.

#### 새로 알게 된 것

- 다크 모드가 생각보다 단순하다는 것을 알았습니다. 색을 처음부터 변수로 만들어 두니, JavaScript는 `<html>`에 속성 하나를 붙였다 떼기만 하면 됐습니다. CSS를 한 줄도 바꾸지 않았는데 화면 전체가 밤으로 바뀌던 순간이 이번 과제에서 가장 기억에 남습니다.
- "이벤트 → 상태 → 화면"이라는 흐름이 모든 기능에 똑같이 들어 있었습니다. 햄버거 메뉴, 다크 모드, 폼, API, 필터까지 결국 같은 모양이었고, 다음에 배울 React가 왜 상태를 중심에 두는지 조금은 이해할 수 있었습니다.
- 인터넷에서 데이터를 가져오는 일에는 기다림과 실패가 함께 있다는 것을 배웠습니다. 성공 화면만 만드는 것으로는 부족했고, 로딩 · 에러 · 빈 상태까지 준비해 두어야 사용자가 당황하지 않습니다.

#### 막혔던 곳과 해결한 방법

- HTML 코드를 `style.css`에 붙여넣는 바람에 햄버거 버튼이 사라졌을 때, 처음에는 무엇이 잘못됐는지 전혀 몰랐습니다. 화면 너비, HTML, CSS를 하나씩 확인해 가며 범인을 좁혀 갔고, 결국 원인은 아주 작은 실수였습니다. 그 뒤로는 코드를 붙여넣기 전에 탭 이름부터 보는 습관이 생겼습니다.
- 다 끝났다고 생각하고 README용 사진을 고르다가, 휴대폰 화면의 제목이 "코난입니 / 다."로 끊겨 있는 걸 발견했습니다. 한 줄(`word-break: keep-all`)이면 고쳐지는 문제였지만, 완성 직전에 다시 들여다본 덕분에 찾을 수 있었습니다. 마지막 점검이 왜 중요한지 알게 됐습니다.
- 폼의 Send 버튼을 눌렀을 때 주소창에 이상한 글자가 붙는 것을 보고, 브라우저에는 내가 시키지 않아도 하는 "기본 동작"이 있다는 것을 알았습니다. `preventDefault()` 한 줄이 왜 필요한지 몸으로 이해한 순간이었습니다.

#### 내 주소가 생긴 날

`git push`가 끝나고 `https://kangyerimi.github.io/`에 접속했을 때, 제 컴퓨터 안에만 있던 페이지가 처음으로 바깥 세상에 나왔습니다. 휴대폰으로 같은 주소에 들어가 햄버거 메뉴를 눌러 보던 그 순간, 하나하나 직접 만든 기능들이 진짜로 동작한다는 게 실감 났습니다. "내 이름은 코난, 탐정이죠."라는 문장처럼, 이번 과제는 모르는 것을 하나씩 추리해 가며 답을 찾아낸 시간이었습니다.

### 23.2 향후 개선

| 항목 | 현재 | 개선 방향 |
|---|---|---|
| 폼 실제 전송 (보너스 미구현) | 화면에 성공 메시지만 표시 | Formspree 또는 EmailJS로 실제 이메일 전송, 전송 중 · 실패 상태 UI 추가 |
| API 요청 횟수 | 새로고침마다 GitHub API 호출 (시간당 60회 제한) | `sessionStorage`에 응답을 잠시 저장해 같은 세션에서는 재사용 |
| 다크 모드 첫 화면 | 다크 모드 사용자가 새로고침하면 아주 잠깐 라이트 화면이 보일 수 있음 | `<head>`에서 테마를 먼저 적용하는 짧은 스크립트 추가 |

---

## 24. 평가 피드백 반영 내역

1차 평가(87점)에서 받은 피드백을 다음과 같이 반영했습니다.

| # | 항목 | 결과 | 피드백 | 반영 | 위치 |
|---|---|---|---|---|---|
| 2 | 다크 모드 | **FAIL** | 클래스 토글 요건 누락, 루트 테마 전환을 클래스 기반으로 통일 | `html.classList.toggle('dark', isDark)` 추가, CSS에 `html.dark` 선택자 연결 (**코드 수정**) | [9.2](#92-다크-모드-변수-data-themedark), [14장](#14-다크-모드와-로컬스토리지) |
| 15 | 모바일 퍼스트 | **FAIL** | 성능 최적화 · 초기 로딩 이점 설명 부족 | 모바일 퍼스트의 스타일 계산 이점 비교표, 초기 로딩 최적화 표 추가, 프로필 이미지 `width` · `height` · `loading="lazy"` 적용 (**코드 수정**) | [11.1](#111-모바일-퍼스트와-브레이크포인트) |
| 1 | 반응형 | PASS | 태블릿 · 데스크톱 기준 명시 | 브레이크포인트 표, CSS 주석 | [11.1](#111-모바일-퍼스트와-브레이크포인트) |
| 3 | 인터랙션 | PASS | 스크롤 기준값 설명 보강 | 기준값별 "정한 이유" 열 추가 | [7장](#7-기준값) |
| 4 | API 상태 UI | PASS | 성공 상태 캡처 명시 | 성공 상태 스크린샷 추가 | [16.4](#164-상태별-화면-검증) |
| 5 | 폼 | PASS | 메시지 접근성 속성 보강 | `aria-describedby`, `role="status"` 적용 (**코드 수정**) | [15.3](#153-메시지-접근성) |
| 7 | 시맨틱 | PASS | `article` 역할 · 섹션별 역할 | 섹션별 역할 표 추가 | [8.1](#81-구조-설계-기준) |
| 8 | CSS 변수 | PASS | 간격 변수 활용 예시 | 간격 변수 사용 코드 추가 | [9.1](#91-root-변수-정의) |
| 9 | 이벤트 | PASS | 중복 등록 제어 사례 | 상황별 중복 방지 표 추가 | [12.0](#120-javascript-작성-규칙) |
| 10 | 상태-렌더링 | PASS | 흐름도 추가 | 이벤트-상태-렌더링 흐름도, API 상태 전이도 추가 | [18장](#18-상태--렌더링-흐름-정리) |
| 11 | 비동기 | PASS | 성공 · 실패 분기 표 | 응답 상황별 분기 표 추가 | [16.2](#162-fetch--asyncawait--trycatch) |
| 12 | map · filter | PASS | 변환 전후 데이터 예시 | API 응답 → 카드 HTML 변환 예시 추가 | [16.3](#163-카드-렌더링-map--구조분해-할당--템플릿-리터럴) |
| 13 | Flexbox · Grid | PASS | 유연성 비교, 레이아웃별 적용 이유 | 비교 행 · 레이아웃별 선택 이유 표 추가 | [10.3](#103-flexbox와-grid를-나눈-기준) |
| 14 | 상태 관리 | PASS | 상태 항목별 책임 | `projectsState` 항목별 책임 표 추가 | [16.1](#161-상태-설계) |

---

## 🔒 보안

- 이 문서와 스크린샷에는 비밀번호, 토큰, 개인키가 포함되어 있지 않습니다.
- `git config` 화면의 이메일과 터미널의 사용자 경로는 마스킹했습니다.
- GitHub 인증은 브라우저 로그인(Git Credential Manager)으로 진행하여 토큰을 직접 다루지 않았습니다.
- GitHub API는 인증 없이 공개 저장소 정보만 조회합니다.
