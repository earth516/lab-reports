# SJ SCIENCE LAB — 실험 시뮬레이션 제작 가이드

기준일: 2026-12-23

새 실험 시뮬레이션을 만들거나 기존 시뮬레이션을 고칠 때 참고하는 문서다. 다른 AI에게 그대로 넘겨도 되도록 독립적으로 썼다.

- 색·글꼴·제목바·메인 화면의 세부 값 → `SJ-SCIENCE-LAB-design-reference.md`
- 채점·PDF 저장·자동 저장 등 보고서 기능 → `design-guide.md`
- 이 문서 → **그림을 움직이고 클릭하며 확인하는 시뮬레이션**을 만드는 방법

> 다른 AI에게 맡길 때는 이 문서와 함께 기준 파일 하나를 주고 “이 구조·스타일을 그대로 따라서 만들어 줘”라고 요청하는 것이 가장 정확하다.
>
> | 만들 것 | 함께 줄 기준 파일 |
> |---|---|
> | 수치가 붙은 그림을 클릭해 확인하는 시뮬레이션 | `reports/earth-science/atmosphere-ocean/greenhouse-energy-balance/` 폴더 전체 |
> | 재생·진행 막대가 있는 3D 시뮬레이션 | `reports/earth-science/geology/sedimentary-structures/index.html` |
> | 도구·작업 기록이 많은 시뮬레이터 | `reports/earth-science/geology/geo-section-lab/index.html` |

---

## 1. 먼저 정할 것

만들기 전에 아래 네 가지를 정한다. 정하지 않고 시작하면 화면에 기능이 쌓여 산만해진다.

1. **학생이 확인할 개념 한 가지** — 예: “지구·대기·지표 각각에서 들어온 에너지와 나간 에너지가 같다.”
2. **학생이 하는 조작** — 클릭, 드래그, 슬라이더, 재생 중 무엇인지 정한다. 조작 종류는 두세 가지 이내로 한다.
3. **결과를 보는 곳** — 그림 자체의 변화인지, 오른쪽 확인 패널의 숫자인지 정한다.
4. **보고서가 필요한지** — 필요 없으면 정보입력·PDF 탭을 붙이지 않는다. 필요하면 `design-guide.md`의 보고서 구조를 따른다.

**하지 않는 것**

- 확인할 개념과 관계없는 “덤 실험”을 옆에 붙이지 않는다. 온실효과 페이지에서는 오른쪽의 ‘대기의 창 실험’을 빼고 우주·대기·지표의 흡수·방출 확인으로 바꿨다.
- 그림 위에 범례를 따로 두지 않는다. 화살표·영역에 이름과 수치를 직접 붙이면 범례가 필요 없다.
- 제목바나 그림 위에 긴 사용 설명을 쓰지 않는다. 짧은 안내 한 줄은 조작부 근처에 둔다.

---

## 2. 파일 구성

```text
reports/<교과>/<분야>/<활동 폴더>/
  index.html        머리글·탭·본문 틀·푸터, 공통 스타일
  <기능>.js         시뮬레이션 하나당 파일 하나 (예: budget.js, atmosphere.js)
  <그림>.webp       참고 그림이 있으면 같은 폴더에 둔다
```

- 시뮬레이션이 여러 개면 기능별로 JS 파일을 나눈다. 각 JS는 자기 영역(`#budget` 등) 안에서만 스타일과 요소를 만든다.
- 외부 라이브러리는 꼭 필요할 때만 쓴다(3D는 THREE). 그 밖의 그림은 SVG와 순수 JS로 만든다.
- 모든 경로는 상대 경로다. `reports/` 아래 4단계 폴더면 루트까지 `../../../../`다.

---

## 3. 페이지 뼈대

### 3-1. `<head>`의 글꼴

```html
<link rel="preload" href="../../../../assets/fonts/pretendard/Pretendard-Regular-core.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="../../../../assets/fonts/pretendard/Pretendard-Bold-core.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../../../../assets/fonts/pretendard/pretendard.css">
```

```css
:root{--sans:'SJ Pretendard','Malgun Gothic','Apple SD Gothic Neo',sans-serif}
body{font-family:var(--sans);letter-spacing:0;word-break:keep-all}
button,input,select,textarea{font-family:var(--sans)}
svg text{font-family:var(--sans)}
```

- 새 페이지에 지금까지 쓰지 않은 기호·특수문자가 많으면 core 글꼴 파일을 다시 만들어야 한다. 그렇지 않으면 extra 파일(굵기당 약 600KB)까지 받는다.
- 글꼴 로드를 기다리는 코드의 확인 문자열은 `'ABC 0123'`처럼 영문·숫자만 쓴다.

### 3-2. 머리글

```text
[로고 52px] 지구과학 탐구활동 (대기·해양)          [활동 목록]
            대기와 해양의 온실효과
```

- 로고는 사이트 첫 화면(`../../../../index.html`)으로 연결한다.
- 오른쪽 끝의 ‘활동 목록’ 버튼은 기존 페이지의 `<style id="sj-list-link-style">`과 `<a class="sj-list-link">`를 그대로 복사한다.
- kicker는 `<교과> 탐구활동 (<분야>)` 형식이다. 분야 이름은 메인의 하위분류 이름과 똑같이 쓴다.
- 머리글 배경은 `#101216`, 탭 줄 배경은 `#1e222b`다.

### 3-3. 시뮬레이션 선택 탭

- 시뮬레이션이 둘 이상이면 한글 이름만 쓴 한 줄 탭으로 고른다. 최소 높이는 44px다.
- 선택된 탭은 포인트 색 글자와 아래쪽 2px 선으로 표시한다.
- 주소 해시(`#budget`)로 탭을 열 수 있게 하면 수업 중 바로 링크하기 좋다.

### 3-4. 푸터

```html
<p class="site-footer-copy">© 교사 이상준. All rights reserved.<br>오류제보/문의: cepheid@kakao.com</p>
```

유튜브·Linktree 배지까지 포함한 전체 형식은 `design-guide.md` 12장을 따른다.

---

## 4. 화면 배치

```text
┌──────────────── 최대 폭 1280px ────────────────┐
│  그림(SVG/Canvas)             │  확인 패널       │
│  조작 버튼·진행 막대          │  (탭·수치·판정)   │
└────────────────────────────────┴─────────────────┘
```

- PC는 왼쪽에 그림과 조작부, 오른쪽에 확인 패널을 둔다. 980px 이하에서는 한 열로 쌓는다.
- 그림 높이를 100vh로 늘리지 않는다. 그림과 패널을 함께 볼 수 있어야 한다.
- 휴대폰(390px)에서 그림의 글자가 너무 작으면 ‘크게 보기’로 확대하고, 선택한 부분이 화면 가운데로 오게 스크롤한다.
- 카드 곡률은 12px, 버튼 곡률은 8px 안팎이다. 테두리는 `#2a2e37` 1px로 얇게 쓴다.

### 색 사용 원칙

- **화면 틀(버튼·탭·패널)은 무채색**으로 쓴다. 강조는 분야 포인트 색 하나만 쓴다(대기·해양 `#6fb3e6`, 지질 `#e0913e`, 그 외 `#7dd3c8`).
- **의미가 있는 색은 그림 안에서만** 쓴다. 예: 태양 복사는 노랑, 지구 복사는 주홍, 대류·전도와 숨은열은 청록.
- 확인 패널에서 항목 색을 쓸 때는 그림의 같은 항목과 같은 색으로 맞춘다.
- 다른 실험 페이지와 나란히 놓았을 때 혼자 튀지 않는지 확인한다. 온실효과 페이지는 파란 UI가 이질적이어서 무채색으로 바꿨다.

---

## 5. SVG 그림 그리기

### 5-1. 좌표와 크기

- `viewBox`를 고정하고(예: `0 0 1400 900`), 모든 도형을 그 좌표로 그린다. 화면 크기가 바뀌어도 위치가 유지된다.
- 포인터 좌표는 `svg.getScreenCTM().inverse()`로 SVG 좌표로 바꿔 쓴다.
- 회전하는 요소는 회전 중심이 그 요소 좌표계의 (0,0)에 오도록 그린다.

### 5-2. 화살표

에너지 흐름처럼 양을 나타내는 화살표는 아래 규칙으로 그린다.

- **몸통과 머리를 하나의 닫힌 `path`로 그린다.** 몸통(`rect`)과 머리(`polygon`)를 따로 그리면 이음매가 보이고, 빛나기 효과가 두 번 겹친다.
- **굵기는 값에 비례하되 제곱근으로 줄인다.** 예: `폭 = 14 × √(값/기준값)`. 그대로 비례하면 100짜리와 4짜리의 차이가 너무 커서 작은 화살표가 안 보인다.
- **갈라지는 화살표는 베지어 곡선으로 부드럽게 꺾는다.** 갈래의 바깥선이 줄기와 정확히 만나야 한다. 1~2px 겹치게 그리면 틈이 생기지 않는다.
- **곧은 화살표는 곧게 그린다.** 일부러 휘게 하지 않는다. 휘어야 하는 경우(예: 대기 위로 올라갔다 내려오는 태양 복사)만 원호(`A`)를 쓴다.
- 참고 그림이 있으면 화살표의 위치·방향·상대 굵기를 그 그림에 맞춘다.

```js
// 곧은 위쪽 화살표: 몸통 폭 32, 머리 폭 56, 머리 높이 42
'M1228 444L1228 257 1216 257 1244 215 1272 257 1260 257 1260 444Z'
```

### 5-3. 이름표와 수치

- 화살표마다 이름과 수치를 바로 옆에 붙인다. 범례는 두지 않는다.
- 수치 글자는 Bold, 이름은 Regular다. SVG 글자에도 `SJ Pretendard`를 지정한다.
- 글자가 화살표와 겹치면 글자 뒤에 배경색 둥근 사각형을 깐다.

### 5-4. 클릭 영역

- 가는 화살표는 누르기 어렵다. 같은 모양의 투명하고 굵은 `path`(`.hit`, `stroke-width` 24 안팎, `stroke:transparent`)를 위에 겹쳐 클릭 영역을 넓힌다.
- 화살표 묶음(`<g class="flow" data-flow="solar" tabindex="0" role="button" aria-label="태양 복사 100">`)에 이벤트를 단다. 키보드 Enter·Space로도 선택되게 한다.

### 5-5. 선택 표시

- 선택한 화살표에 바로 `filter`를 걸면 빛이 옆 화살표 위로 번진다.
- 대신 **화살표 층 아래에 ‘후광 층’(`<g class="halo">`)을 두고, 선택한 화살표의 도형을 복제해 넣어** 빛을 낸다. 선택이 바뀌면 후광 층을 비우고 다시 채운다.
- 선택하지 않은 화살표는 투명도를 조금 낮춰 선택한 것이 드러나게 한다.

```js
svg.innerHTML = landscape() + '<g class="halo" aria-hidden="true"></g><g class="arrows"></g>' + labels();
// 선택할 때
halo.replaceChildren(...Array.from(source.querySelectorAll('path:not(.hit)'), p => p.cloneNode()));
```

---

## 6. 상호작용

### 6-1. 수치를 누르면 화살표가 반짝이기

수치·이름표·패널 항목 중 어디를 눌러도 해당 화살표가 3번 반짝이게 한다. 학생이 숫자와 그림을 연결하기 쉽다.

```css
@keyframes sim-flash{
  0%,50%,100%{filter:none}
  25%,75%{filter:brightness(1.12) drop-shadow(0 0 4px #fff) drop-shadow(0 0 10px #ffc400)}
}
.flow.flash{animation:sim-flash .55s ease-in-out 3}
@media(prefers-reduced-motion:reduce){.flow.flash{animation:none}}
```

```js
function flash(key){
  const node = svg.querySelector('.flow[data-flow="' + key + '"]');
  if (!node) return;
  node.classList.remove('flash');
  void node.getBoundingClientRect();          // 같은 화살표를 다시 눌러도 다시 반짝이게
  node.classList.add('flash');
  node.addEventListener('animationend', () => node.classList.remove('flash'), { once:true });
}
```

- 여러 화살표를 묶은 항목(예: ‘지표 방출 합계’)을 누르면 묶인 화살표가 모두 반짝이게 한다.
- 애니메이션을 줄이는 사용자 설정(`prefers-reduced-motion`)이면 반짝임을 끈다.

### 6-2. 확인 패널

오른쪽 패널은 “학생이 직접 더해 보고 맞는지 확인”하는 자리다.

```text
[ 우주 | 대기 | 지표 ]          ← 탭

  흡수(들어옴)        방출(나감)
  태양 복사  100      반사  30
                      지구 복사  70
  ─────────────      ─────────────
  합계  100           합계  100

  ✓ 들어온 양 = 나간 양
```

- 영역(경계)마다 들어오는 항목과 나가는 항목을 데이터로 정해 두고 패널을 만든다.
- 양쪽 합계와 판정 한 줄을 보여 준다. 판정 색은 맞으면 초록(`#4ade80`), 틀리면 `--coral`이다.
- **도전 모드**에서는 항목 하나를 빈칸으로 두고, 학생이 입력하기 전까지 그쪽 합계를 `?`로 가린다. 합계를 보여 주면 빼기만 해도 답이 나온다.
- 패널 항목을 누르면 그림의 화살표가 선택되고 반짝인다(6-1).

### 6-3. 재생형 시뮬레이션

- 재생·일시정지·처음으로 버튼과 진행 막대를 그림 바로 아래에 둔다.
- 재생 중 단계 설명은 오른쪽 패널에서 바뀐다.
- 화면 밖(다른 탭)에 있을 때는 그리기를 멈춘다(`IntersectionObserver` 또는 탭 전환 시 정지).

---

## 7. 데이터와 그림을 나누기

수치·이름·연결 관계는 파일 위쪽의 객체 하나에 모으고, 그림·패널·판정은 그 객체를 읽어서 만든다. 수치를 고칠 때 한 곳만 바꾸면 된다.

```js
// 수치는 대기 위에 들어오는 태양 복사를 100으로 놓은 값이다.
const flux = {
  solar:   { label:'들어오는 태양 복사', amount:100, kind:'sun', info:'(누르면 패널에 뜨는 설명)' },
  window:  { label:'대기의 창',          amount:4,   kind:'ir',  info:'...' },
  skyEmit: { label:'대기·구름의 우주 방출', amount:66, kind:'ir', info:'...' },
  latent:  { label:'숨은열',             amount:21,  kind:'heat', info:'...' },
  // ...
};
const colors = { sun:'#ffd070', ir:'#ff907d', heat:'#79d8d4' };   // 종류별 색은 여기 한 곳에서만
const boundaries = {   // question: 도전 모드에서 빈칸으로 둘 항목
  earth:  { tab:'우주', name:'지구 전체', incoming:['solar'], outgoing:['cloudReflect','groundReflect','window','skyEmit'], question:'window' },
  air:    { tab:'대기', name:'대기',     incoming:['skySun','skyIR','sensible','latent'], outgoing:['skyEmit','down'], question:'skyEmit' },
  ground: { tab:'지표', name:'지표면',   incoming:['groundSun','down'], outgoing:['skyIR','window','sensible','latent'], question:'down' },
};
```

- 같은 값을 HTML 글자로 따로 적지 않는다. 그림의 수치와 패널의 수치가 어긋나는 원인이 된다.
- 함수가 선언되기 전에 쓰이는 `const` 도우미 함수가 없도록, 도우미 함수는 그림 데이터보다 위에 둔다(초기화 전 접근 오류 방지).

---

## 8. 접근성·기기

- 클릭할 수 있는 모든 요소는 키보드로 선택할 수 있어야 하고, 포커스가 보여야 한다(`:focus-visible`).
- 터치 영역은 최소 44px로 한다.
- 화면 낭독기를 위해 그림 요소에 `aria-label`(이름 + 수치)을 단다. 장식용 층은 `aria-hidden="true"`.
- 인쇄할 때는 ‘활동 목록’ 버튼과 조작 버튼을 숨긴다.

---

## 9. 완성 전 점검

- [ ] PC(1366px)와 휴대폰(390px)에서 가로 넘침이 없다.
- [ ] 콘솔에 오류가 없다.
- [ ] 모든 탭·버튼·화살표·패널 항목을 눌러 봤다. 키보드로도 눌러 봤다.
- [ ] 수치를 누르면 해당 화살표가 반짝이고, 같은 것을 다시 눌러도 다시 반짝인다.
- [ ] 확인 패널의 합계와 판정이 모든 영역에서 맞다. 도전 모드의 `?`가 제대로 가려진다.
- [ ] 글꼴이 `SJ Pretendard`로 나오고, 네트워크에서 core 파일만 받는다(extra를 받으면 새 글자가 있다는 뜻).
- [ ] 로고와 ‘활동 목록’ 버튼이 첫 화면으로 간다.
- [ ] 머리글·탭·푸터가 다른 실험 페이지와 같은 모양이다.
- [ ] 첫 화면 `index.html`의 `ITEMS`에 `kind: 'sim'`으로 등록했다(9-1 참고).
- [ ] 기존 파일을 고쳤다면 줄바꿈 형식(CRLF/LF)을 원래대로 유지했다.

---

### 9-1. 첫 화면 목록에 등록하기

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

---

## 10. 다른 AI에게 요청할 때 예시

```text
첨부한 simulation-guide.md, SJ-SCIENCE-LAB-design-reference.md와
greenhouse-energy-balance 폴더의 파일을 참고해서
'○○○ 시뮬레이션'을 만들어 줘.

- 위치: reports/<교과>/<분야>/<활동 폴더>/index.html
- 확인할 개념: (한 문장)
- 학생 조작: (클릭/드래그/슬라이더/재생 중)
- 오른쪽 패널: (무엇을 확인하게 할지)
- 보고서(PDF): 필요 없음 / 필요함
- 첫 화면 등록: index.html의 ITEMS에 kind: 'sim'으로 한 줄 추가

머리글·탭·푸터·글꼴·색은 기준 파일과 똑같이 하고,
범례와 관련 없는 추가 실험은 넣지 마.
궁금한 점은 만들기 전에 질문해 줘.
```
