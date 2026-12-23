# 🙋 고은 | 기획·경영사무 포트폴리오

> **Codyssey 웹 1-1 · 나를 소개하는 웹페이지 처음부터 만들기**  
> 외부 라이브러리 없이 순수 HTML, CSS, JavaScript로 만든 반응형 포트폴리오 웹사이트입니다. GitHub API로 저장소 목록을 불러오고, 다크 모드·햄버거 메뉴·스크롤 애니메이션·폼 검증이 모두 "이벤트 → 상태 변경 → 화면 업데이트" 흐름으로 동작합니다. AI와 협업해 구현했습니다.

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-Flex%20%26%20Grid-1572B6?style=flat-square&logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black">
  <img alt="No Library" src="https://img.shields.io/badge/Dependencies-None-2E7D32?style=flat-square">
  <img alt="GitHub API" src="https://img.shields.io/badge/API-GitHub%20REST-181717?style=flat-square&logo=github&logoColor=white">
  <img alt="GitHub Pages" src="https://img.shields.io/badge/Deploy-GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white">
</p>

**배포 URL:** https://qjskffj-code.github.io/codyssey_allnone_1-1/  
**GitHub 저장소:** https://github.com/qjskffj-code/codyssey_allnone_1-1

## 결과물

| 데스크톱 | 모바일 | 다크 모드 |
| :---: | :---: | :---: |
| <img src="images/screenshots/desktop.png" alt="데스크톱 첫 화면" height="170"> | <img src="images/screenshots/mobile.png" alt="모바일 첫 화면" height="170"> | <img src="images/screenshots/dark.png" alt="다크 모드 첫 화면" height="170"> |

---

## Summary

| 구분 | 내용 |
|---|---|
| 해결한 문제 | 채용 담당자가 짧은 시간 안에 "누구이고, 무엇을 했고, 어떻게 연락하는지"를 확인할 수 있는 개인 웹페이지 만들기 |
| 구현 형태 | 정적 웹사이트 1페이지 (GitHub Pages 배포) |
| 섹션 | Hero · 소개(About) · 역량(Skills) · 프로젝트(Projects) · 수상·자격·교육 · 연락처(Contact) · Footer |
| 핵심 흐름 | 사용자 이벤트 → `state` 객체 변경 → render 함수가 화면 갱신 |
| 상태 → 렌더링 흐름 | 다크 모드, GitHub API, 폼 검증, 언어 필터, 햄버거 메뉴, 프로젝트 상세 창, 타이핑 (7개, 요구 기준 3개 이상) |
| 반응형 | 모바일 퍼스트, 768px(태블릿) · 1024px(데스크톱) |
| 외부 API | GitHub REST API, 로딩 · 성공 · 에러 · 빈 상태 4가지 UI, 403(요청 한도) 처리 |
| 상태 유지 | 다크 모드 설정을 localStorage에 저장 |
| 보너스 | 언어별 필터, 타이핑 효과, 시스템 다크 모드 감지 (4개 중 3개) |
| 외부 의존성 | 없음 (웹 폰트 Pretendard만 파일로 포함) |

### 바로가기

- [프로젝트 개요](#overview)
- [문제와 해결 방법](#problem--solution)
- [설계: 파일과 상태](#design)
- [처리 흐름](#architecture)
- [핵심 기능](#features)
- [입력 검증과 경계 케이스](#input-validation)
- [반응형 레이아웃](#responsive-layout)
- [프로젝트 구조](#project-structure)
- [실행과 배포](#how-to-run--deploy)
- [테스트](#testing)
- [공식 미션 요구사항](#공식-미션-요구사항-체크리스트)
- [오류 해결 기록](#troubleshooting)
- [배운 점](#what-i-learned)

---

# Overview

기획·경영사무 직무에 지원하면서, 이력서 한 장으로는 보여 주기 어려운 실무 경험과 프로젝트를 한곳에 정리할 페이지가 필요했습니다. 이 미션을 단순히 과제로 끝내지 않고 실제 지원할 때 링크로 보낼 수 있는 포트폴리오로 만드는 것을 목표로 했습니다.

화면 문구는 채용 담당자가 빨리 읽을 수 있도록 섹션마다 짧게 줄였고, 대표 프로젝트는 카드에 요약만 보여 주고, 기간·역할·한 일·결과는 카드를 눌렀을 때 열리는 상세 창에 담았습니다. 공개 저장소에 올라가는 버전이라 이메일 같은 개인 연락처는 넣지 않았습니다.

## What I Built

1. **Semantic Layout** · `header`, `nav`, `main`, `section`, `article`, `footer`로 7개 섹션 구성
2. **Responsive Design** · 모바일 퍼스트 CSS, 768px부터 가로 메뉴, 1024px부터 다단 배치
3. **Interactive UI** · 햄버거 메뉴, 부드러운 스크롤, 헤더 배경 변경, 맨 위로 버튼, 스크롤 애니메이션
4. **Dark Mode** · CSS 변수 교체 방식, localStorage 저장, 시스템 설정 감지
5. **GitHub API** · 최신 저장소 6개를 카드로 표시, 4가지 상태 UI, 언어별 필터
6. **Form Validation** · 빈 칸, 이메일 형식, 메시지 길이 검사와 입력칸별 에러 메시지
7. **Project Detail** · 대표 프로젝트 카드 3개와 `<dialog>` 상세 창

## Tech / Tools

| 영역 | 사용 기술 | 역할 |
|---|---|---|
| Markup | HTML5 | 시맨틱 구조, 접근성 속성(`alt`, `label`, `aria-*`) |
| Style | CSS3 | CSS 변수, Flexbox(헤더·버튼), Grid(카드 목록), 미디어 쿼리, transition |
| Script | JavaScript ES6+ | DOM 선택·조작, 이벤트 처리, `fetch` + `async/await`, 배열 메서드 |
| Browser API | localStorage, Intersection Observer, matchMedia | 테마 저장, 스크롤 애니메이션, 시스템 다크 모드 감지 |
| External API | GitHub REST API | `users/qjskffj-code/repos` 저장소 목록 |
| Font | Pretendard (SIL OFL 1.1) | 사이트에 쓰인 글자만 남긴 woff2 파일을 직접 포함 |
| Tools | VS Code + Live Server, Git, GitHub Pages | 개발, 버전 관리, 배포 |

---

# Problem & Solution

## Problem

- 화면 폭이 360px 휴대폰부터 1440px 모니터까지 다양해, 한 가지 배치로는 어딘가에서 깨집니다.
- GitHub API는 응답이 늦거나, 실패하거나, 시간당 60회 한도(403)에 걸릴 수 있습니다.
- 다크 모드를 골라도 새로고침하면 처음 상태로 돌아갑니다.
- 문의 폼에 빈 칸이나 잘못된 이메일을 넣고 보낼 수 있습니다.
- 기능마다 화면을 직접 고치는 코드가 흩어지면, 어떤 이벤트가 무엇을 바꾸는지 따라가기 어렵습니다.

## Solution

| 문제 | 해결 방법 |
|---|---|
| 다양한 화면 폭 | 모바일 기준으로 먼저 작성하고 `min-width` 미디어 쿼리로 넓은 화면 배치를 추가 |
| 카드 열 개수 | `repeat(auto-fit, minmax(260px, 1fr))`로 화면 폭에 맞게 열 수가 자동 조절 |
| API 지연·실패 | `state.repos.status`를 loading / success / error / empty로 나눠 상태별 UI 표시, 다시 시도 버튼 |
| 요청 한도 초과 | 403·429 응답을 따로 감지해 "잠시 후 다시 시도" 안내, 불러온 목록을 10분 동안 localStorage에 저장해 새로고침 때 다시 요청하지 않음 |
| 테마 초기화 | 선택한 테마를 localStorage에 저장하고 시작할 때 읽어 적용 |
| 잘못된 폼 입력 | 제출 시 `preventDefault()` 후 필드별 검사, 에러는 해당 입력칸 바로 아래 표시 |
| 흩어진 화면 갱신 | 상태는 `state` 객체 한 곳에 두고, 화면은 render 함수만 바꾸도록 역할 분리 |

---

# Design

## 파일별 역할

| 파일 | 하는 일 | 하지 않는 일 |
|---|---|---|
| `index.html` | 7개 섹션의 구조와 고정 내용(소개, 역량, 수상·자격·교육, 폼) | 동작, 색상 |
| `css/style.css` | 색상·폰트·간격 변수, 다크 모드 변수, 레이아웃, 반응형, 애니메이션 | 상태 판단 |
| `js/projects.js` | 대표 프로젝트 3개의 내용(카드 문구, 상세 창 문구, 이미지 경로) | 화면 그리기 |
| `js/main.js` | 상태 관리, 이벤트 연결, API 호출, 화면 갱신 | 스타일 직접 지정 (클래스만 붙였다 뗌) |

JavaScript는 `element.style`로 색이나 위치를 바꾸지 않고, `classList`로 클래스만 붙였다 뗍니다. 모양은 CSS가, 언제 바뀔지는 JavaScript가 정하도록 나눴습니다.

## HTML 구조와 시맨틱 태그

### 왜 시맨틱 태그를 썼는가

`div`만으로도 화면은 똑같이 그릴 수 있지만, 태그 이름에 "이 영역이 무엇인지"를 담으면 세 가지가 좋아집니다.

| 이유 | 설명 |
|---|---|
| 접근성 | 화면 읽기 프로그램이 `header`, `nav`, `main`, `footer`를 랜드마크로 인식해, 사용자가 "메뉴로 이동", "본문으로 이동"을 바로 할 수 있습니다. |
| 검색·공유 | 검색 엔진과 링크 미리보기가 본문(`main`)과 각 섹션 제목을 구분해 읽습니다. |
| 유지보수 | 코드를 열었을 때 `div class="..."`를 하나씩 읽지 않아도 구조가 보여, 수정할 위치를 빨리 찾습니다. |

### 구조를 나눈 기준

1. **페이지 전체 → 영역**: 모든 페이지에 공통으로 있는 머리(`header`), 길잡이(`nav`), 본문(`main`), 꼬리(`footer`)를 먼저 나눴습니다.
2. **본문 → 주제별 섹션**: 메뉴 하나에 대응하는 주제 하나를 `section` 하나로 만들고, 각 섹션은 `h2` 제목을 가지며 `aria-labelledby`로 제목과 연결했습니다.
3. **섹션 → 독립된 내용 단위**: 떼어서 다른 곳에 옮겨도 뜻이 통하는 묶음(역량 분야 하나, 수상 목록, 자격 목록)은 `article`로 감쌌습니다. 순서가 의미 있는 이력은 `ol`, 순서가 없는 목록은 `ul`을 썼습니다.

### 태그별 사용 위치

| 태그 | 사용 위치 | 선택 이유 |
|---|---|---|
| `header` | 상단 고정 영역(로고, 메뉴, 테마·메뉴 버튼) | 사이트 전체의 머리 영역 |
| `nav` | 섹션 이동 메뉴 (`aria-label="주요 메뉴"`) | 다른 섹션으로 가는 길잡이 링크 묶음 |
| `main` | Hero부터 Contact까지 본문 전체 | 페이지의 핵심 내용, "본문 바로가기" 링크의 도착점 |
| `section` | Hero, 소개, 역량, 프로젝트, 수상·자격·교육, 연락처 | 제목이 있는 주제 단위 |
| `article` | 역량 분야 4개, 수상 칸, 자격 칸 | 독립적으로 읽혀도 뜻이 통하는 내용 |
| `figure` | 소개의 프로필 일러스트, 상세 창의 화면 이미지 | 본문과 연결된 이미지 |
| `ol` / `ul` | 이력 타임라인(`ol`), 메뉴·칩·카드 목록(`ul`) | 순서가 의미 있는지 여부로 구분 |
| `form` · `label` | 문의 폼 (`for`–`id` 연결) | 입력칸 이름을 화면 읽기 프로그램이 읽고, 이름을 눌러도 입력칸에 커서가 감 |
| `dialog` | 대표 프로젝트 상세 창 | 열리면 뒤 화면을 막고 Esc로 닫히는 기능을 브라우저가 기본 제공 |
| `details` · `summary` | 재직 중 실무 교육 12건 | JavaScript 없이 펼치고 접기 |
| `footer` | 저작권, GitHub 링크 | 사이트 전체의 꼬리 영역 |

## 화면 상태 (`state`)

| 상태 | 값 | 바꾸는 이벤트 | 다시 그리는 함수 |
|---|---|---|---|
| `theme` | `'light'` / `'dark'` | 테마 버튼 클릭, 시스템 설정 변경 | `renderTheme()` |
| `menuOpen` | `true` / `false` | 햄버거 버튼 클릭, 메뉴 링크 클릭, Esc | `renderMenu()` |
| `repos.status` | `'loading'` / `'success'` / `'error'` / `'empty'` | 페이지 로드, 다시 시도 클릭 | `renderRepos()` |
| `repos.items` | 저장소 배열 | API 응답, 저장해 둔 목록 | `renderRepos()` |
| `repos.note` | 안내 문구 또는 빈 값 | 요청 실패 후 저장해 둔 목록을 보여 줄 때 | `renderRepos()` |
| `filter` | `'전체'` 또는 언어 이름 | 필터 버튼 클릭 | `renderRepos()` |
| `formErrors` | 필드별 에러 문구 | 제출, 입력 | `renderField()` |
| `openProjectId` | 열린 프로젝트 id 또는 `null` | 카드 클릭, 닫기 버튼, 바깥 클릭, Esc | `renderModal()` |
| `typedCount` | 지금까지 써진 글자 수 | 타이머(처음 한 번) | `renderTyping()` |

## 기준값

| 항목 | 값 | 위치 |
|---|---|---|
| 헤더 배경 변경 | 스크롤 **60px** 이상 | `HEADER_CHANGE` |
| 맨 위로 버튼 표시 | 스크롤 **300px** 이상 | `SCROLL_TOP_SHOW` |
| 스크롤 애니메이션 | 요소가 **20%**(threshold 0.2) 보일 때 | `REVEAL_THRESHOLD` |
| 저장소 표시 개수 | 최신 **6개**, 포크 제외 | `REPO_COUNT` |
| 저장소 목록 저장 시간 | **10분** 동안 다시 요청하지 않음 | `REPO_CACHE_TIME` |
| 메시지 최소 길이 | **10자** | `rules.message` |
| 타이핑 속도 | 한 글자당 **45ms**, 처음 한 번만 | `TYPING_SPEED` |

모든 기준값은 `js/main.js` 맨 위 상수에 모아 두어, 숫자 하나만 고치면 바뀝니다.

---

# Architecture

## 이벤트 → 상태 변경 → 화면 업데이트

```mermaid
flowchart LR
    subgraph E["이벤트"]
        E1["테마 버튼 click"]
        E2["페이지 로드 / 다시 시도 click"]
        E3["폼 submit · input"]
        E4["필터 버튼 click"]
        E5["햄버거 버튼 click"]
        E6["프로젝트 카드 click"]
    end
    subgraph S["상태 변경 (state)"]
        S1["theme"]
        S2["repos.status · items"]
        S3["formErrors"]
        S4["filter"]
        S5["menuOpen"]
        S6["openProjectId"]
    end
    subgraph R["화면 업데이트"]
        R1["renderTheme()<br/>data-theme 교체 → CSS 변수 변경"]
        R2["renderRepos()<br/>상태별 메시지 · 카드 목록"]
        R3["renderField()<br/>에러 문구 표시/숨김"]
        R5["renderMenu()<br/>.active 토글"]
        R6["renderModal()<br/>상세 창 열기/닫기"]
    end
    E1 --> S1 --> R1
    E2 --> S2 --> R2
    E3 --> S3 --> R3
    E4 --> S4 --> R2
    E5 --> S5 --> R5
    E6 --> S6 --> R6
    S1 -. "저장" .-> L[("localStorage")]
```

## GitHub API 상태 변화

페이지가 열리면 먼저 10분 안에 저장해 둔 목록이 있는지 보고, 없을 때만 저장소를 요청합니다. 결과에 따라 네 가지 화면 중 하나를 보여 줍니다. 색이 있는 상자가 사용자가 실제로 보는 화면입니다.

```mermaid
flowchart LR
    A(["페이지 로드"]) --> K{"10분 안에<br/>저장한 목록?"}
    K -->|"있음: 요청 안 함"| OK
    K -->|"없음"| L["🔄 로딩 중...<br/>(loading)"]
    L --> F{"요청 결과"}
    F -->|"성공: 목록 저장"| C{"저장소 수<br/>(포크 제외)"}
    F -->|"실패 + 예전 목록 있음"| OLD["🗂️ 예전에 저장한 목록<br/>+ 안내 문구"]
    F -->|"실패 + 예전 목록 없음"| ERR["⚠️ 프로젝트를 불러올 수 없습니다<br/>+ 원인 안내 + 다시 시도<br/>(error)"]
    C -->|"1개 이상"| OK["🗂️ 최신 6개 카드<br/>+ 언어 필터<br/>(success)"]
    C -->|"0개"| EMPTY["📭 표시할 프로젝트가 없습니다<br/>(empty)"]
    ERR -.->|"다시 시도 클릭"| L
    OK -.->|"필터 클릭: 다시 요청하지 않고<br/>목록만 다시 그림"| OK

    classDef load fill:#EAF1FF,stroke:#2F6FED,color:#1F3A5F
    classDef ok fill:#E8F5E9,stroke:#2E7D32,color:#1B5E20
    classDef bad fill:#FDECEA,stroke:#D93025,color:#8A1C14
    classDef none fill:#F4F6F8,stroke:#8A98AD,color:#4A5568
    class L load
    class OK ok
    class OLD ok
    class ERR bad
    class EMPTY none
```

실패는 원인에 따라 안내 문구만 다르게 보여 줍니다.

| 실패 원인 | 감지 방법 | 추가 안내 |
|---|---|---|
| 요청 한도 초과 (시간당 60회) | 응답 코드 403 · 429 | 잠시 후 다시 시도해 주세요 |
| 인터넷 연결 끊김 | `fetch`가 `TypeError` 발생 | 인터넷 연결을 확인해 주세요 |
| 그 외 서버 오류 (404 등) | `response.ok`가 false | 오류 코드 표시 |

---

# Features

## 1. 햄버거 메뉴

768px 미만에서는 메뉴를 숨기고 햄버거 버튼을 보여 줍니다. 버튼을 누르면 `classList.toggle('active')`로 메뉴가 열리고, 다시 누르거나 메뉴 링크를 누르거나 Esc를 누르면 닫힙니다. `aria-expanded`도 함께 바꿔 화면 읽기 프로그램이 열림 상태를 알 수 있게 했습니다.

## 2. 부드러운 스크롤 · 현재 섹션 표시

메뉴를 누르면 `scrollIntoView({ behavior: 'smooth' })`로 해당 섹션까지 부드럽게 이동합니다. 고정 헤더에 제목이 가리지 않도록 CSS `scroll-padding-top`을 헤더 높이만큼 줬고, 지금 보고 있는 섹션의 메뉴는 색으로 강조됩니다.

## 3. 헤더 배경 변경 · 맨 위로 버튼

`scroll` 이벤트에서 `scrollY`를 확인해 60px 이상이면 헤더에 `.scrolled`(배경색·그림자), 300px 이상이면 맨 위로 버튼에 `.show`를 붙입니다. 버튼을 누르면 `window.scrollTo({ top: 0, behavior: 'smooth' })`로 맨 위로 갑니다.

## 4. 다크 모드

버튼을 누르면 `<html data-theme="dark">`로 바뀌고, CSS의 `[data-theme='dark']`에 정의한 색 변수가 적용되어 전체 색이 한 번에 바뀝니다. 선택한 값은 localStorage에 저장되어 새로고침 후에도 유지됩니다. 저장한 값이 없으면 운영체제 설정(`prefers-color-scheme`)을 따릅니다.

**처음 열 때 적용 순서:** ① localStorage에 저장된 값 → ② 없으면 운영체제 다크 모드 설정 → ③ 둘 다 없으면 라이트 모드. 사용자가 직접 고른 적이 없을 때만 운영체제 설정이 바뀌는 것을 따라갑니다.

## 5. 스크롤 애니메이션

`.reveal` 요소를 Intersection Observer로 지켜보다가 20% 이상 보이면 `.visible`을 붙여 아래에서 위로 서서히 나타나게 합니다. 한 번 나타난 요소는 관찰을 멈춥니다. 운영체제에서 "움직임 줄이기"를 켠 사용자에게는 애니메이션을 끕니다.

## 6. GitHub 저장소 카드 · 언어 필터

`fetch`와 `async/await`로 저장소를 받아 `filter`(포크 제외) → `sort`(최근 수정 순) → `slice`(6개)로 고른 뒤, `map`과 템플릿 리터럴로 카드 HTML을 만듭니다. 카드에 필요한 값은 구조분해 할당으로 꺼냅니다.

불러온 목록은 카드에 쓰는 값만 골라 localStorage에 10분 동안 저장합니다. 그 사이에 새로고침하면 GitHub에 다시 요청하지 않고, 요청이 실패하면 예전에 저장한 목록과 함께 "지금은 새로 불러올 수 없어 저장한 목록을 보여 준다"는 안내를 띄웁니다.

```js
const { name, description, language, html_url: url, pushed_at: pushedAt } = repo;
```

언어 필터 버튼은 받아 온 저장소의 언어 목록으로 자동 생성되고, 누르면 `state.filter`만 바뀐 뒤 목록을 다시 그립니다.

## 7. 대표 프로젝트 카드 · 상세 창

`js/projects.js`의 프로젝트 배열을 `map`과 템플릿 리터럴로 카드 HTML로 바꿉니다. 데스크톱에서는 3개를 나란히, 태블릿에서는 한 줄에 하나씩 사진 왼쪽·글 오른쪽으로, 모바일에서는 세로로 쌓아 보여 줍니다. 카드를 누르면 `openProjectId` 상태가 바뀌고 `renderModal()`이 `<dialog>` 안에 기간·인원·역할, 문제, 한 일, 결과, 어려움과 배운 점, 화면을 그립니다. 닫기 버튼, 창 바깥 클릭, Esc 중 어떤 방법으로 닫아도 상태가 `null`로 돌아가고 누른 카드로 포커스가 돌아갑니다.

## 8. 타이핑 효과 (보너스)

첫 화면에서 무엇부터 읽어야 할지 헷갈리지 않도록, 이름·요약·버튼은 처음부터 보이고 한 줄 소개 한 줄만 처음 한 번 타이핑됩니다.

- 한 글자당 45ms로 써지고, 다 써지면 1초 뒤 깜빡이는 커서가 사라집니다.
- 보이지 않는 전체 문장이 자리를 먼저 잡고 그 위에 글자가 겹쳐 나와서, 써지는 동안 아래 글이 밀리지 않습니다.
- 운영체제에서 "움직임 줄이기"를 켠 사용자에게는 처음부터 문장 전체를 보여 줍니다.
- 화면 읽기 프로그램에는 숨긴 글(`.sr-only`)로 문장 전체를 한 번에 읽어 줍니다.

---

# Input Validation

## 처리 순서

```text
submit → preventDefault() → 앞뒤 공백 제거 → 빈 칸인가? → 형식이 맞는가? → 모두 통과하면 성공 메시지, 폼 초기화
              (실패한 칸 아래에 에러 문구 표시, 첫 번째 잘못된 칸으로 커서 이동)
```

입력 중에는 에러가 이미 보이는 칸만 다시 검사해, 고치는 순간 에러 문구가 사라집니다.

## 경계 케이스

| 칸 | 입력 | 결과 | 표시 문구 |
|---|---|---|---|
| 이름 | (빈 칸), `   ` (공백만) | ❌ | 이름을 입력해 주세요. |
| 이름 | `홍길동` | ✅ | - |
| 이메일 | (빈 칸) | ❌ | 이메일을 입력해 주세요. |
| 이메일 | `abc`, `abc@`, `abc@site` | ❌ | 이메일 형식이 올바르지 않습니다. 예: name@example.com |
| 이메일 | `a b@site.com` (중간 공백) | ❌ | 이메일 형식이 올바르지 않습니다. |
| 이메일 | `name@example.com` | ✅ | - |
| 메시지 | (빈 칸) | ❌ | 메시지를 입력해 주세요. |
| 메시지 | `안녕하세요` (9자 이하) | ❌ | 메시지는 10자 이상 입력해 주세요. |
| 메시지 | 10자 이상 | ✅ | - |
| 전체 통과 | - | ✅ | ○○님, 메시지가 접수되었습니다. (연습용 폼이라 실제로 전송되지는 않습니다) |

이메일 검사는 `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` 정규식으로 "공백 없는 글자 @ 공백 없는 글자 . 공백 없는 글자" 형태인지 확인합니다. 각 입력칸은 `label for`와 `id`로 연결했고, 에러 문구는 `aria-describedby`로 입력칸과 이어 두었습니다.

---

# Responsive Layout

| 구간 | 메뉴 | 소개 | 역량 | 대표 프로젝트 · 저장소 카드 | 연락처 |
|---|---|---|---|---|---|
| ~767px (모바일, 기본) | 햄버거 | 사진 위, 글 아래 | 1열 | 1열 | 1열 |
| 768px~ (태블릿) | 가로 메뉴 | 사진 왼쪽, 글 오른쪽 | 2열 | 대표 프로젝트: 1열 가로형(사진 왼쪽, 글 오른쪽) · 저장소: 화면 폭에 따라 2열 | 1열 |
| 1024px~ (데스크톱) | 가로 메뉴 | 사진 크게 | 강점 3열, 도구 4열 | 대표 프로젝트 3열 · 저장소 3열 | 소개 왼쪽, 폼 오른쪽 |

- **Flexbox**: 한 방향으로 늘어서는 요소(헤더의 로고·메뉴·버튼, 버튼 묶음, 칩 목록)
- **Grid**: 행과 열이 함께 있는 요소(카드 목록, 소개, 역량, 연락처)

## 왜 모바일 퍼스트로 작성했는가

CSS의 기본 규칙은 가장 좁은 화면(모바일) 기준으로 쓰고, 화면이 넓어질 때만 `@media (min-width: 768px)`, `@media (min-width: 1024px)` 안의 규칙을 더했습니다.

| 관점 | 이유 |
|---|---|
| 성능 | 모바일은 기본 규칙만 적용하고, 넓은 화면용 다단 배치 규칙은 적용하지 않습니다. 데스크톱 규칙을 먼저 쓰고 모바일에서 되돌리는 방식(max-width)보다 덮어쓰는 규칙이 적어, 성능이 약한 휴대폰에서 브라우저가 계산할 스타일이 줄어듭니다. 이미지는 `loading="lazy"`로 화면에 가까워질 때 불러오고, 폰트는 쓰는 글자만 남겨(서브셋) 모바일 데이터 사용을 줄였습니다. |
| 가독성 | 좁은 화면에서는 한 줄에 하나씩 쌓이므로 "무엇을 먼저 보여 줄지" 순서를 먼저 정해야 합니다. 이름 → 한 줄 소개 → 요약 → 버튼 순서를 모바일에서 정한 뒤, 넓은 화면에서는 같은 순서를 유지한 채 옆으로 펼치기만 했습니다. |
| 유지보수 | 기본 규칙(모바일)은 모든 화면에 공통으로 적용되고, 미디어 쿼리에는 "넓어지면 달라지는 점"만 있어서, 어떤 화면에서 무엇이 바뀌는지 파일 끝의 두 블록만 보면 알 수 있습니다. |

```css
/* 기본: 모바일 (1열) */
.feature-grid { display: grid; grid-template-columns: 1fr; }

/* 1024px 이상: 넓어지면 3열로 펼침 */
@media (min-width: 1024px) {
  .feature-grid { grid-template-columns: repeat(3, 1fr); }
}
```

---

# Project Structure

```text
├── index.html              # 메인 페이지 (7개 섹션)
├── css/
│   └── style.css           # 전체 스타일 (변수 → 기본 → 섹션별 → 768px → 1024px)
├── js/
│   ├── projects.js         # 대표 프로젝트 데이터 (defer로 연결)
│   └── main.js             # 상태, 이벤트, API, 상세 창, 폼 검증 (defer로 연결)
├── images/
│   ├── favicon.svg
│   ├── profile/            # 프로필 일러스트
│   ├── projects/           # 대표 프로젝트 화면
│   └── screenshots/        # README 결과물 캡처
├── fonts/                  # Pretendard woff2 + 라이선스 안내
└── README.md
```

---

# How to Run & Deploy

## 로컬 실행

1. VS Code에서 폴더를 엽니다.
2. `index.html`에서 마우스 오른쪽 버튼 → **Open with Live Server**를 누릅니다.

GitHub API는 인증 없이 시간당 60회까지 호출할 수 있어, 짧은 시간에 새로고침을 반복하지 않습니다.

## GitHub Pages 배포

1. 공개 저장소에 파일을 올립니다.
2. 저장소 **Settings → Pages → Build and deployment**에서 Source를 `Deploy from a branch`, Branch를 `main` / `/(root)`로 저장합니다.
3. 1~2분 뒤 `https://qjskffj-code.github.io/codyssey_allnone_1-1/`에서 확인합니다.

---

# Testing

테스트 환경: **Chrome 최신 버전 · 화면 폭 390px / 820px / 1440px**

| 테스트 항목 | 입력 또는 조건 | 기대 결과 | 결과 |
|---|---|---|---|
| 가로 넘침 | 390px, 820px, 1440px | 좌우 스크롤 없음 | PASS |
| 햄버거 메뉴 | 390px에서 버튼 클릭 | 메뉴 열림, 다시 클릭 시 닫힘 | PASS |
| 메뉴 전환 | 768px 이상 | 햄버거 숨김, 가로 메뉴 표시 | PASS |
| 헤더 배경 | 500px 스크롤 | `.scrolled` 적용 | PASS |
| 맨 위로 버튼 | 500px 스크롤 | 버튼 표시 | PASS |
| 다크 모드 유지 | 전환 후 새로고침 | 다크 모드 유지, localStorage `theme=dark` | PASS |
| 시스템 다크 모드 | 저장값 없음 + 운영체제 다크 | 다크 모드로 시작 | PASS |
| API 성공 | 정상 응답 | 카드 6개, 언어 필터 5개 | PASS |
| API 403 | 요청 한도 초과 응답 | "프로젝트를 불러올 수 없습니다" + 한도 안내 + 다시 시도 | PASS |
| 목록 저장 | 성공 후 10분 안에 새로고침 | API를 다시 요청하지 않고 같은 카드 표시 | PASS |
| 403 + 저장된 목록 | 10분 지난 저장 목록 + 403 응답 | 저장한 목록 + "저장한 목록을 보여 줍니다" 안내 | PASS |
| 빈 상태 | 빈 배열 응답 후 다시 시도 | "표시할 프로젝트가 없습니다." | PASS |
| 폼 에러 | 이메일 `abc`, 나머지 빈 칸 | 세 칸 모두 아래에 에러 문구 | PASS |
| 폼 성공 | 올바른 값 입력 | 성공 메시지, 폼 초기화 | PASS |
| 상세 창 | 카드 클릭 후 Esc | 창 열림, Esc로 닫힘, 누른 카드로 포커스 복귀 | PASS |
| 타이핑 효과 | 페이지 로드 | 한 줄 소개만 써지고 끝나면 커서 사라짐, 아래 글 밀림 없음 | PASS |
| 금지 문법 | `var`, `onclick`, `style="` 검색 | 0건 | PASS |

API 403과 빈 상태는 브라우저 테스트 도구로 응답을 바꿔서 확인했습니다. 배포 후 실제 URL에서 같은 항목을 다시 확인합니다.

---

# 공식 미션 요구사항 체크리스트

## 구조 · HTML

- [x] `index.html`, `css/`, `js/`, `images/` 폴더 분리, 외부 CSS·JS 연결
- [x] 시맨틱 태그 `header`, `nav`, `main`, `section`, `article`, `footer` (선택 이유와 기준: [HTML 구조와 시맨틱 태그](#html-구조와-시맨틱-태그))
- [x] Hero(인사말: 이름과 한 줄 소개로 자기소개, CTA) · About(소개, 프로필 이미지) · Skills · Projects(GitHub API) · Contact(폼) · Footer(저작권, 소셜 링크)
- [x] 메뉴 앵커 링크, 모든 이미지 `alt`, 폼 `label for`-`id` 연결

## CSS

- [x] `css/style.css` 외부 스타일시트, `:root` 변수(색상, 폰트, 간격), `[data-theme="dark"]` 변수
- [x] 헤더 Flexbox(로고 왼쪽, 메뉴 오른쪽), 카드 Grid(`auto-fit`, `minmax`)
- [x] 모바일 퍼스트, 768px · 1024px, 모바일에서 햄버거 버튼 (작성 이유: [왜 모바일 퍼스트로 작성했는가](#왜-모바일-퍼스트로-작성했는가))
- [x] 버튼·카드 hover + transition, 카드 box-shadow

## JavaScript

- [x] `defer`로 연결, `const`/`let`만 사용, `onclick` 없이 `addEventListener`
- [x] `querySelector`/`querySelectorAll`, `textContent`/`innerHTML`, `classList.add`/`remove`/`toggle`
- [x] `click`, `submit`, `scroll`, `input` 이벤트, `preventDefault()`
- [x] 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`/`filter`/`forEach`
- [x] `fetch` + `async/await` + `try/catch`, 로딩·성공·에러(재시도)·빈 상태, 403 처리
- [x] 상태 → 렌더링 흐름 3개 이상 (5개)

## 인터랙션

- [x] 햄버거 메뉴 `classList.toggle('active')`
- [x] 부드러운 스크롤
- [x] 맨 위로 버튼 (300px)
- [x] 헤더 배경 변경 (60px)
- [x] 다크 모드 + localStorage
- [x] 스크롤 애니메이션 (threshold 0.2)
- [x] 폼: 필수값, 이메일 형식, 필드 근처 에러, 성공 메시지

## 배포 · 제출

- [ ] GitHub Pages 배포 URL
- [x] README: 프로젝트 설명, 사용 기술, 배포 URL, 스크린샷
- [x] 데스크톱 · 모바일 · 다크 모드 스크린샷

## Bonus

- [x] 언어별 프로젝트 필터 (`array.filter()`)
- [x] 타이핑 효과
- [ ] 폼 실제 전송 (공개 사이트에 연락처를 노출하지 않기 위해 연습용 폼으로 유지)
- [x] 시스템 다크 모드 감지 (`prefers-color-scheme`)

---

# Troubleshooting

## 1. 미리보기 화면에서 저장소 목록이 항상 오류로 표시됨

**증상:** 배포 전 미리보기 링크에서 열면 GitHub 저장소 칸이 매번 "불러올 수 없습니다"로 나왔습니다.

**원인:** 미리보기 서비스가 보안 정책으로 외부 주소(`api.github.com`) 요청을 막고 있었습니다. 코드 문제가 아니라 실행 환경 문제였습니다.

**해결:** Live Server(내 PC)에서 정상적으로 6개가 불러와지는 것을 확인했고, 덕분에 에러 상태 화면이 실제로 어떻게 보이는지도 함께 점검할 수 있었습니다.

## 2. 교육장 와이파이에서 요청 한도 초과가 자주 뜸

**증상:** 배포한 사이트를 교육장에서 열면 "요청 한도(시간당 60회)를 넘었습니다"가 자주 보였습니다.

**원인:** GitHub API는 로그인 없이 부르면 IP 하나당 시간당 60회까지만 응답합니다. 같은 와이파이를 쓰는 여러 사람의 요청이 한 IP로 합쳐지고, 새로고침할 때마다 다시 요청하면서 한도를 금방 넘었습니다.

**해결:** 불러온 목록을 localStorage에 10분 동안 저장해 새로고침 때는 요청하지 않게 했고, 요청이 실패해도 예전에 저장한 목록이 있으면 안내 문구와 함께 보여 주도록 바꿨습니다. 처음 방문했는데 한도에 걸린 경우에는 기존처럼 에러 화면과 다시 시도 버튼이 나옵니다.

## 3. 모바일에서 화면이 옆으로 밀림

**증상:** 390px 화면에서 좌우로 스크롤이 생겼습니다.

**원인:** 화면 밖까지 걸쳐 있는 Hero 배경 장식 원이 페이지 폭을 넓히고 있었습니다.

**해결:** Hero 섹션에 `overflow: hidden`을 주고, 세 가지 화면 폭에서 `scrollWidth`와 화면 폭이 같은지 확인했습니다.

## 4. 웹 폰트 파일 용량

**증상:** Pretendard 원본 폰트는 굵기 하나당 약 2.6MB라, 네 가지 굵기를 그대로 쓰면 첫 화면이 늦게 뜰 수 있었습니다.

**해결:** 사이트에 실제로 쓰인 글자만 남긴 woff2 파일을 만들어 제목용 굵기는 각각 약 45KB로 줄였습니다. GitHub 저장소 설명처럼 나중에 바뀔 수 있는 글을 위해 본문 굵기(Regular)에는 자주 쓰는 한글 2,350자를 모두 넣어 약 170KB입니다.

---

# Limitations & Future Work

- 문의 폼은 실제로 전송되지 않습니다. 취업용 버전에서는 Formspree 같은 서비스로 실제 메일 전송을 붙일 수 있습니다.
- 저장소 목록은 최근 수정 순 6개만 보여 줍니다. 보여 줄 저장소를 직접 고르는 기능은 없습니다.
- 대표 프로젝트는 요약 카드만 있고, 상세 내용(맡은 일, 어려웠던 점)을 펼쳐 보는 화면은 없습니다.
- 다크 모드 설정을 JavaScript가 읽은 뒤 적용하기 때문에, 다크 모드 사용자는 새로고침할 때 아주 잠깐 밝은 화면이 보일 수 있습니다.

---

# What I Learned

- 같은 버튼 클릭이라도 "무엇이 바뀌었는지(상태)"와 "화면을 어떻게 보여 줄지(렌더링)"를 나눠 두니, 기능을 추가할 때 고칠 곳이 분명해졌습니다. 언어 필터는 상태 하나와 render 함수 재사용만으로 붙일 수 있었습니다.
- API 연동은 성공 화면보다 실패·빈 상태 화면을 만드는 데 더 많은 고민이 필요했습니다. 실제로 미리보기 환경에서 요청이 막히면서 에러 화면이 필요한 이유를 직접 확인했습니다.
- 모바일 화면을 먼저 만들고 넓은 화면을 덧붙이는 방식은, 작은 화면에서 꼭 필요한 내용이 무엇인지 먼저 정하게 만들었습니다.
- 개발자가 아닌 기획·사무 직무 지원자로서, 요구사항을 표로 정리하고 하나씩 대조하며 확인하는 과정이 기획 업무와 닮아 있다는 것을 느꼈습니다.

---

<p align="center">
  <strong>Codyssey Web 1-1</strong><br>
  배운 것을 업무에 바로 적용하는 기획·경영사무 지원자 고은
</p>
