# SJ SCIENCE LAB — 다른 AI에게 전달하는 디자인 참고서

기준일: 2026-11-01

기준: 현재 저장소의 메인 페이지, 퇴적암 활동 보고서, 사용자 확인을 마친 퇴적 구조 시뮬레이션.

이 문서는 다른 AI가 SJ SCIENCE LAB의 디자인을 이어서 작업하기 위한 독립적인 참고서다. 디자인을 새로 제안하기보다 아래 기준과 기존 화면을 재현한다. 기능을 수정할지는 사용자의 별도 요청에 따른다.

## 1. 가장 먼저 지킬 기준

- 어두운 배경, 얇은 테두리, 차분한 분야별 포인트 색을 사용한다.
- **메인은 Pretendard(프리텐다드)**, **실험·보고서 페이지도 Pretendard**(저장소에 올린 파일, Regular·SemiBold·Bold)를 사용한다. 각 페이지의 제목·본문·버튼·입력란에 해당 글꼴을 일관되게 적용한다.
- 실험 페이지 제목바는 **로고 + 분류 문구 + 제목**으로 간결하게 구성하고, 오른쪽 끝에 **‘활동 목록’ 버튼**을 둔다(5장).
- 제목바에 “재생해 보고 확인해 보세요” 같은 긴 활동 설명을 넣지 않는다. 필요한 설명은 본문의 활동 안내나 해당 조작 영역에 둔다.
- 로고는 제목 가까이에 둔다. 로고만 왼쪽으로 이동시켜 제목과의 간격을 벌리지 않는다.
- 시뮬레이션 선택 탭은 한글 이름 위주의 작은 한 줄 탭으로 만든다. 영문명·환경 설명을 쌓아 큰 카드처럼 만들지 않는다.
- 시뮬레이션 화면과 조작부·설명을 함께 볼 수 있도록 공간을 배분한다. 큰 그림과 불필요한 여백으로 화면을 채우지 않는다.
- 디자인만 변경하는 작업에서는 시뮬레이션 계산, 재생, 시점, 채점, 저장, 이벤트 연결을 유지한다.

## 2. 참고 파일과 전달할 자료

아래 경로는 저장소 루트 기준이다. 문서만 다른 곳으로 옮길 경우 링크 대상 파일도 함께 전달해야 한다.

| 용도 | 참고 파일 |
|---|---|
| 메인 화면·분류·검색·활동 카드 | [index.html](index.html) |
| 일반 활동 보고서의 기준 | [퇴적암 관찰하기](reports/earth-science/geology/sedimentary-rocks/index.html) |
| 간결한 3D 시뮬레이션 디자인의 기준 | [퇴적 구조 시뮬레이션](reports/earth-science/geology/sedimentary-structures/index.html) |
| 도구·작업 기록이 많은 시뮬레이터 | [지질 단면도](reports/earth-science/geology/geo-section-lab/index.html) |
| 채점·PDF·저장 등 보고서 구현 세부 규칙 | [design-guide.md](design-guide.md) |
| 폴더 구조·메인 연결 방법 | [README.md](README.md) |

다른 AI에 전달할 최소 구성:

1. 이 Markdown 파일.
2. 작업 종류에 맞는 기존 HTML 파일 한 개. 메인을 수정한다면 루트 `index.html`도 전달한다.
3. 아래 글꼴 두 파일과 로고 이미지. 파일이 없으면 AI가 시스템 기본 글꼴이나 임의 로고로 대체하지 않도록 누락 사실을 알려준다.

```text
assets/fonts/pretendard/pretendard.css
assets/fonts/pretendard/Pretendard-{Regular,SemiBold,Bold}-{core,extra}.woff2
assets/images/sj-science-logo.png
```

실제 구현 파일과 오래된 안내가 충돌하면 사용자의 최신 지시와 확인된 화면을 우선한다. 기존 `design-guide.md`의 보고서 전용 규칙을 단순 시뮬레이션에 일괄 적용하지 않는다.

## 3. 글꼴

### 메인 페이지 — Pretendard

2026-11-01 사용자 확인으로 메인 `index.html`은 원래 사용하던 Pretendard로 확정했다. 실험 페이지는 경기천년바탕체 → 강원교육모두체(2026-12-12)를 거쳐 2026-12-13부터 Pretendard를 사용한다.

- 스타일시트: `https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css`
- 글꼴: `"Pretendard", "Pretendard Variable", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`
- 본문 줄 간격 1.55, 자간 −.01em.
- 수량 등 `--mono` 영역: `ui-monospace, "SF Mono", Menlo, Consolas, monospace`.
- 메인은 CDN Pretendard를 그대로 쓰고, 실험 페이지용 `pretendard.css`를 추가하지 않는다. Pretendard CDN 로드 실패 시 위 대체 글꼴을 사용한다.

### 실험·보고서 페이지 — Pretendard (직접 올린 파일)

2026-12-13부터 실험 페이지도 메인과 같은 Pretendard를 쓴다. 메인은 CDN, 실험 페이지는 저장소의 `assets/fonts/pretendard/` 파일을 쓴다.

| 항목 | 기준 |
|---|---|
| 이름 | Pretendard (SIL OFL 1.1) |
| CSS 별칭 | `SJ Pretendard` |
| 굵기 | Regular 400 / SemiBold 600 / Bold 700 |
| 파일 나눔 | 굵기마다 `-core`(한글 2,350자·영문·숫자·기호·실험 페이지에 쓰인 글자, 약 200KB)와 `-extra`(나머지 글자, 약 600KB) |
| 실제로 받는 양 | 보통 core 세 개, 약 0.6MB. extra는 드문 글자(예: 학생 이름의 ‘똠’)가 화면에 나올 때만 받는다 |
| 대체 글꼴 | `Malgun Gothic`, `Apple SD Gothic Neo`, `sans-serif` |
| 일반 보고서 본문 | 17px / 줄 간격 1.85 |
| 시뮬레이션 기본 본문 | 16px / 줄 간격 1.75 |
| 주요 조작 안내·보조 설명 | 원칙적으로 13px 이상 |
| 실험·보고서 자간·줄바꿈 | 자간 0, `word-break:keep-all` |

`@font-face` 여섯 개(굵기 3 × core·extra)와 각 파일의 `unicode-range`는 공용 파일 `assets/fonts/pretendard/pretendard.css` 하나에 모아 두었다. 페이지에는 `@font-face`를 직접 쓰지 않고 이 파일을 연결한다. `reports/<교과>/<분야>/<활동>/index.html` 위치 기준 경로다. 다른 깊이에서는 `../` 개수를 다시 맞춘다(`test/ecosystem-lab/<활동>/`은 `../../../`).

```html
<link rel="preload" href="../../../../assets/fonts/pretendard/Pretendard-Regular-core.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="../../../../assets/fonts/pretendard/Pretendard-Bold-core.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../../../../assets/fonts/pretendard/pretendard.css">
```

```css
:root {
  --sans: 'SJ Pretendard', 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif;
  --mono: var(--sans);
}
body {
  font-family: var(--sans);
  letter-spacing: 0;
  word-break: keep-all;
  -webkit-font-smoothing: antialiased;
}
button, input, select, textarea { font-family: var(--sans); }
```

- PDF·PNG 저장 전 글꼴 확인(`sjWaitForReportFonts()`)은 `document.fonts.load('400 17px "SJ Pretendard"', 'ABC 0123')`처럼 **영문·숫자만** 넣는다. 한글을 넣으면 extra 파일까지 내려받는다.
- 새 실험 페이지에 지금 없는 글자(새 기호 등)를 많이 쓰면 core 파일을 다시 만들어야 화면에서 extra를 받지 않는다. core는 원본 TTF에서 fontTools subset으로 만든다(`hinting=False`).
- 실험·보고서에 Google Fonts 등으로 다른 글꼴을 추가하지 않는다. SVG의 글자도 같은 글꼴을 지정한다. Canvas에 글자를 그리거나 PDF·PNG를 저장할 때에는 해당 파일의 글꼴 로드 대기 처리를 유지한다.

## 4. 색상 — 실험·보고서 페이지

```css
:root {
  color-scheme: dark;
  --paper: #0c0e12;
  --surface: #171a20;
  --sunk: #1e222b;
  --ink: #e8eaee;
  --body: #b4b9c4;
  --faint: #8b909b;
  --line: #2a2e37;
  --line-soft: #22262b;
  --sea: #7dd3c8;
  --sea-deep: #7dd3c8;
  --sea-soft: rgba(125,211,200,.14);
  --coral: #e06a5b;
}
```

제목바 배경은 `#101216`. 입력 영역은 `--paper`, 일반 패널은 `--surface`, 탭 바탕은 `--sunk`를 사용한다.

| 실험 페이지의 소속 | 포인트 색 | 연한 강조 배경 |
|---|---|---|
| 지구과학 → 지질 | `#e0913e` 황토색 | `rgba(224,145,62,.14)` |
| 지구과학 → 대기·해양 | `#6fb3e6` 파란색 | `rgba(111,179,230,.14)` |
| 그 외 일반 보고서 | `#7dd3c8` 민트색 | `rgba(125,211,200,.14)` |

퇴적 구조 시뮬레이션은 동일한 지질 포인트 색을 `--accent`·`--ochre`라는 변수로 사용한다. 변수명만 다르다는 이유로 동작 중인 코드와 변수를 전부 바꾸지 않는다. 해당 시뮬레이션의 보조 글자는 `#a8aeb9`, 조작 카드는 `#1c2027`, 3D 배경은 `#11171d`다.

보고서의 PDF 미리보기는 **흰 종이 배경·어두운 글자**를 유지한다. 화면용 다크 테마를 인쇄 영역에 적용하지 않는다.

## 5. 실험 페이지 제목바와 로고

구성:

```text
[로고]  지구과학 탐구활동 (지질)
        퇴적 구조 시뮬레이션
```

| 항목 | PC | 700px 이하 |
|---|---|---|
| 로고 상자 | 52 × 52px | 44 × 44px |
| 로고와 제목 묶음 간격 | 10px | 8px |
| 제목바 왼쪽 여백 | 18px | 12px |
| 시뮬레이션 제목 | 1.4rem | 1.15rem |
| 시뮬레이션 분류 문구 | .88rem | .8rem |
| 시뮬레이션 제목바 상하 여백 | 1.4rem | 1.1rem |

일반 보고서 제목은 PC 1.4rem, 모바일 1.2rem이다. 분류 문구는 `<교과> 탐구활동 (<분야>)` 형식이다. 제목은 흰색, 분류 문구는 분야별 포인트 색을 사용한다.

로고 원본은 128 × 124px 투명 PNG다. 정사각형 상자 안에서 `width:100%; height:auto`로 비율을 보존한다. 자르기, 늘리기, 임의 테두리·배경 추가를 하지 않는다. 로고와 제목을 하나의 flex 묶음으로 정렬한다.

제목바 오른쪽 끝에는 사이트 첫 화면으로 가는 **‘활동 목록’ 버튼**을 둔다. 로고도 같은 곳으로 연결한다. 버튼은 높이 42px·테두리 `#2a2e37`·배경 `#171a20`·글자 14px(620px 이하 13px)이고, 인쇄할 때는 숨긴다. 각 페이지의 `<style id="sj-list-link-style">`과 `<a class="sj-list-link">`를 그대로 복사해 쓴다. 지질 단면도처럼 도구 버튼 묶음이 있는 페이지는 그 묶음의 마지막에 넣는다.

실험 제목바에는 긴 소개 문단, 영문 부제, 홍보성 문구를 넣지 않는다. **메인 페이지의 사이트 소개 한 문장은 별도 용도이므로 유지한다.**

## 6. 탭 — 세 종류를 구분한다

### 메인 교과 선택 탭

지구과학 / 통합과학·과학탐구실험을 고르는 둥근 묶음이다. 바깥 곡률 13px, 버튼 곡률 9px, 버튼 글자 14px, 안쪽 여백 10px 18px. 선택된 탭은 민트 배경에 어두운 글자다.

### 일반 보고서 단계 탭

`01 정보입력`, `02 활동안내`처럼 번호와 이름을 표시한다. 글자 .95rem, 아래쪽 선택 테두리 2px, 가로로 넘칠 때 스크롤 가능, 상단 고정 구조를 유지한다. 완료 표시·자유 이동·보고서 미리보기 동작은 기존 파일을 따른다.

### 시뮬레이션의 주제 선택 탭

퇴적 구조 시뮬레이션에서 확인된 구성은 `사층리 / 점이층리 / 연흔 / 건열`이다.

- 한 줄 배치, 최소 높이 44px.
- PC: 안쪽 여백 10px 22px, 글자 .95rem.
- 모바일: 안쪽 여백 10px 12px, 글자 .9rem. 네 탭을 한 줄로 배치한다.
- 선택 상태는 포인트 색 글자 + 아래쪽 2px 선 + 패널 배경.
- 영문명과 퇴적 환경은 탭에 표시하지 않는다. 원본 동작 보존을 위해 HTML에 남아 있다면 CSS로 숨길 수 있다.
- 단순 시뮬레이션에 보고서의 단계 번호·정보입력·PDF 탭을 임의로 추가하지 않는다.

## 7. 시뮬레이션 본문과 조작부

퇴적 구조 시뮬레이션을 기준으로 한다.

- 최대 폭 1280px, 중앙 정렬. 일반 보고서는 최대 폭 1060px이다.
- PC는 왼쪽 3D 화면·재생 조작, 오른쪽 지층 방향·단계 설명 패널.
- 980px 이하에서는 한 열로 배치한다.
- 본문 여백은 PC 20px 26px, 980px 이하 18px, 640px 이하 14px.
- 패널 사이 간격은 PC 18px, 모바일 14px. 카드 안쪽 여백은 PC 16px, 모바일 14px.
- 카드·3D 화면 곡률은 12px, 조작 버튼은 대체로 8px. 테두리는 얇게 유지한다.
- 3D 화면은 기존 비율과 높이 제한을 유지한다. 화면 높이를 무조건 100vh로 늘리지 않는다.
- 재생 버튼·진행 막대는 3D 화면 바로 아래에 둔다. 정면 보기·자동 시점 등 기존 조작 기능을 유지한다.
- 설명 제목은 17~19px, 카드 본문은 14~15px, 짧은 안내는 13px 기준이다.
- 새 CSS는 해당 시뮬레이션 영역에 범위를 한정한다. 다른 탭·표·버튼에 의도치 않게 적용되지 않도록 한다.

디자인 수정 중 보존할 것: 원본 `<script>`, 버튼·입력란의 ID와 `data-*`, 이벤트 연결, Canvas, 모델 계산, 애니메이션 시간, URL 해시로 주제를 선택하는 기능.

## 8. 메인 화면 디자인

> **2026-12 변경**: 첫 화면(`index.html`)을 허브(SJ's EarthScience)와 같은 디자인으로 새로 만들었다. `?view=sim`(시뮬레이션 실험실)과 `?view=report`(실험·활동 보고서)로 나뉘며, 분류 색은 `index.html`의 `SUBS`에 있다. 아래 값 중 첫 화면과 다른 것은 예전 구조이므로 실제 `index.html`을 따른다. 목록 등록 방법은 9장을 본다.

메인은 실험 페이지와 다른 배경·카드 팔레트를 사용한다.

| 항목 | 값 |
|---|---|
| 배경 | `#0a0d14` + 은은한 방사형 그라데이션 |
| 패널 | `#12161f` |
| 패널 위쪽 | `#171c27` |
| 기본 글자 | `#e8eaee` |
| 보조 글자 | `#8b909b` |
| 테두리 | `rgba(148,163,194,.14)` |
| 기본 포인트 | `#7dd3c8` |
| 콘텐츠 최대 폭 | 1060px |
| 좌우 여백 | 20px |
| 카드 곡률 / 간격 | 14px / 12px |
| 카드 안쪽 여백 | 15px 17px |
| 카드 제목 / 설명 | 15.5px / 13px |

- 구조: 로고·사이트 제목·짧은 소개 → 교과 탭 → 검색 → 하위분류별 카드 → 푸터.
- 카드 열 수: 기본 3열, 900px 이하 2열, 560px 이하 1열.
- 메인 제목은 PC `clamp(32px,5vw,44px)`, 560px 이하 `clamp(24px,6vw,32px)`.
- 메인 제목의 흰색·민트·보라색 그라데이션과 은은한 별빛·지구 장식은 메인 전용이다. 실험 제목바로 복제하지 않는다.
- 카드 호버는 위로 2px 이동하는 정도로 작게 유지한다.
- 애니메이션을 줄이는 사용자 설정(`prefers-reduced-motion`)을 존중한다.
- 파일이 없는 활동은 `ITEMS`에서 `soon: true`로 두고 “준비 중”으로 표시하며 링크로 열리지 않게 한다.

현재 메인의 분류 표시색은 다음과 같다. 이는 **메인 분류를 구분하는 색**이며 실험 내부의 포인트 색 표와 혼동하지 않는다.

| 메인 분류 | 색 |
|---|---|
| 대기·해양 | `#6fb3e6` |
| 지질 | `#e0913e` |
| 우주 | `#7d8cff` |
| 융합 | `#2bb6a4` |
| 물리학 | `#7d8cff` |
| 화학 | `#ff8a65` |
| 생명과학 | `#6fcf97` |
| 통합과학의 지구과학 | `#e0913e` |

## 9. 폴더·메인 연결

```text
index.html
assets/
  fonts/pretendard/
    pretendard.css
    Pretendard-Regular-core.woff2 · -extra.woff2 (SemiBold·Bold도 같은 형식)
  images/sj-science-logo.png
reports/
  earth-science/
    geology/
      sedimentary-structures/
        index.html
```

활동마다 영문 소문자·하이픈으로 폴더를 만들고 그 안에 `index.html`을 둔다.

첫 화면 목록은 루트 `index.html`의 `ITEMS` 배열에 한 줄(객체)을 넣어 등록한다. `kind`로 시뮬레이션(`'sim'`)과 보고서(`'report'`)를 나눈다.

```js
{ kind: 'sim', tab: 'earth', sub: '대기·해양', id: 'greenhouse', emoji: '☀️', name: '온실효과와 지구 열수지',
  desc: '대기의 역할을 예측하고, 두 페트병의 온도 곡선과 지구의 에너지 흐름을 비교해요',
  url: 'reports/earth-science/atmosphere-ocean/greenhouse-energy-balance/index.html' },
```

| 항목 | 값 |
|---|---|
| `kind` | `'sim'`(시뮬레이션 실험실, `?view=sim`) 또는 `'report'`(실험·활동 보고서, `?view=report`) |
| `tab` | `'earth'`(지구과학) 또는 `'integrated'`(통합과학·과탐실) |
| `sub` | 탭 안의 묶음 이름. `index.html`의 `SUBS`에 있는 이름과 똑같이 쓴다 |
| `id` | 영문 이름. 허브의 ‘탐구’ 배지 기록에 쓰이므로 한 번 정하면 바꾸지 않는다. 허브 `config.js`의 `SIMS`/`LABS`에도 같은 `id`로 넣어야 카드 숫자가 맞는다 |
| `url` | 실제 파일 위치(`reports/...`) |
| `soon` | `true`면 ‘준비 중’으로 흐리게 표시하고 열리지 않는다 |

예전의 `REPORTS` 배열(폴더 경로로 탭·분류를 자동 계산하던 방식)은 더 이상 쓰지 않는다. 지금은 `tab`과 `sub`를 직접 적는다.

메인의 카드 설명은 유지하되, 같은 문장을 실험 제목바에 다시 넣지 않는다. 공유 글꼴·로고는 활동 폴더마다 복제하지 않고 상대 경로로 참조한다.

## 10. 보고서 전용 기능과 푸터

보고서를 만드는 경우에만 `design-guide.md`의 채점·저장·PDF 규칙을 추가 적용한다.

- 이론적 배경의 개념 빈칸에는 정답과 일치하는 초성 힌트를 둔다.
- 채점은 확인 버튼으로 실행한다. 정답 공개만으로 완료 처리하지 않는다.
- 입력 자동 저장 표시는 실제 저장 성공·실패와 일치해야 한다.
- 단순 시뮬레이션에 구현되지 않은 자동 저장·완료·PDF 기능을 표시하지 않는다.
- PDF 미리보기는 흰 배경, 본문 `#141414`. 기존 내보내기 여백·페이지 나눔·글꼴 대기 처리를 보존한다.

푸터 문구와 링크:

```text
© 교사 이상준. All rights reserved.
오류제보/문의: cepheid@kakao.com
유튜브: https://www.youtube.com/@science_earth
Linktree: https://linktr.ee/earth_sj
```

메인·일반 보고서는 저작권 문구를 가운데, 링크를 오른쪽에 둔다. 퇴적 구조 시뮬레이션의 확인된 푸터는 문구 왼쪽·링크 오른쪽이다. 기존 페이지 수정 시 각 배치를 유지하고 모바일에서는 세로로 배치한다. 새 창 링크는 `rel="noopener"`를 사용한다.

## 11. 전달 전 확인

- [ ] 메인은 Pretendard를 로드하고, 실험 페이지는 `assets/fonts/pretendard/pretendard.css` 경로가 맞고, 글꼴 확인 문자열에 한글을 넣지 않았는가?
- [ ] 제목·본문·탭·버튼에 다른 기본 글꼴이 섞이지 않는가?
- [ ] 실험 제목바에 긴 설명 없이 로고·분류·제목과 오른쪽 ‘활동 목록’ 버튼만 있는가?
- [ ] 로고 크기·비율·제목과 간격이 맞는가?
- [ ] 시뮬레이션 탭이 한 줄로 간결하며 선택 상태가 보이는가?
- [ ] 작은 화면에서 본문 가로 넘침이나 조작 버튼 겹침이 없는가?
- [ ] 키보드 포커스가 보이고 버튼·입력란의 이름이 제공되는가?
- [ ] 디자인 수정 전후 시뮬레이션 스크립트와 조작 연결이 유지되는가?
- [ ] 메인 카드가 올바른 분류에 한 번만 표시되고 실제 파일로 연결되는가?
- [ ] 브라우저에서 확인한 항목과 코드만 비교한 항목을 구분해 보고했는가?

## 12. 다른 AI에게 함께 전달할 요청문

```text
첨부한 SJ SCIENCE LAB 디자인 참고서와 기존 HTML을 기준으로 작업해 주세요.
사용자가 요청한 변경만 적용하고, 기존 시뮬레이션 기능과 계산·재생·조작 연결은 유지해 주세요.

메인은 Pretendard, 실험·보고서는 저장소의 assets/fonts/pretendard/pretendard.css(Pretendard)를 연결해 주세요. 제공된 로고를 사용하고, 실험 제목바는 로고·분류·제목과 오른쪽 ‘활동 목록’ 버튼으로 구성해 주세요.
시뮬레이션 선택 탭은 한글 이름 위주의 작은 한 줄 탭으로 만들어 주세요.
메인 화면과 실험 페이지의 팔레트·탭 형태는 문서에서 구분한 기준을 따라 주세요.

일반 보고서를 만드는 경우에는 design-guide.md의 채점·저장·PDF 규칙을 추가로 참고해 주세요.
단순 시뮬레이션에는 요청하지 않은 보고서 기능을 추가하지 마세요.
첨부하지 않은 글꼴이나 이미지가 필요하면 누락 사실을 알려 주세요.

완료 후 변경한 파일과 확인한 내용을 알려 주세요.
실제 화면에서 확인하지 않은 내용을 확인했다고 표현하지 마세요.
```
