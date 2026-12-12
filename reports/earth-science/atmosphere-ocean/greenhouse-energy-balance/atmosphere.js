(() => {
  "use strict";

  const root = document.getElementById("atmosphere");
  if (!root) return;

  const questions = [
    {
      prompt: "온실 기체가 있는 대기를 더하면, 어떤 복사 경로가 새로 생길까?",
      answers: ["태양에서 지표로", "대기에서 지표로", "지표에서 우주로"],
      correct: 1,
      hints: [
        "대기가 없는 그림에서도 태양빛은 지표에 도달해요. 출발점이 대기인 화살표를 찾아보세요.",
        "",
        "대기가 없어도 지표는 우주로 적외선을 내보내요. 대기가 생기면 아래로 향하는 화살표도 나타나요."
      ],
      explanation: "맞아요. 온실 기체는 지표가 방출한 적외선의 일부를 흡수하고, 대기는 지표 쪽과 우주 쪽 모두로 적외선을 방출해요."
    },
    {
      prompt: "지표가 흡수하는 태양 에너지가 같다면, 평형에 도달한 지표는 어느 쪽이 더 따뜻할까?",
      answers: ["대기가 없을 때", "두 조건에서 같은 온도", "온실 기체가 있는 대기가 있을 때"],
      correct: 2,
      hints: [
        "지표가 받는 에너지를 비교해 보세요. 온실 기체가 있는 쪽에서는 대기가 아래로 내보낸 적외선도 지표에 도달해요.",
        "두 지표가 흡수하는 태양 에너지는 같아요. 여기에 지표가 대기로부터 받는 적외선까지 더해 보세요.",
        ""
      ],
      explanation: "맞아요. 대기의 적외선도 흡수하는 지표는 더 높은 온도에서 더 많은 복사 에너지를 방출하며 평형에 도달해요."
    }
  ];

  const routes = {
    sunlight: ["태양 → 지표", "두 모형에서 지표가 흡수하는 태양 복사 에너지의 양은 같습니다."],
    escape: ["지표 → 우주", "대기가 없으면 지표에서 방출한 적외선은 모두 우주로 나갑니다."],
    absorb: ["지표 → 대기", "대기의 온실 기체가 지표에서 방출된 적외선의 일부를 흡수합니다."],
    upward: ["대기 → 우주", "대기가 방출한 적외선 가운데 일부는 우주로 나갑니다."],
    downward: ["대기 → 지표", "대기가 아래로 방출한 적외선을 지표가 흡수합니다. 대기층이 있는 그림에서 새로 생긴 경로입니다."],
    window: ["지표 → 우주", "지표에서 나온 적외선 중 일부는 대기에 흡수되지 않고 우주로 직접 나갑니다. 이 경로를 ‘대기의 창’이라고 합니다."]
  };
  const visibleRoutes = {
    no: ["sunlight","escape"],
    yes: ["sunlight","absorb","upward","downward","window"],
    compare: ["sunlight","window","absorb","upward","downward"]
  };

  function scene(withAir) {
    const mode = withAir ? 'yes' : 'no';
    const id = 'at-' + mode + '-';
    const name = withAir ? '대기가 있을 때' : '대기가 없을 때';
    const surface = "M31 254Q349 196 683 236L707 286Q365 247 13 307Z";
    const branchColors = {solar:'#b67202', infra:'#bf5145'};
    function route(key, d, kind, label, x, y, anchor='middle') {
      const color=branchColors[kind];
      return `<g class="at-route" data-route="${key}" role="button" tabindex="0" aria-label="${name}, ${routes[key][0]} 경로" aria-pressed="false">
        <path class="at-hit" d="${d}" stroke-width="30" stroke="transparent" fill="none"/>
        <path d="${d}" stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round" marker-end="url(#${id}${kind})"/>
        <path class="at-tracer" d="${d}" pathLength="100" stroke="#fff6cf" stroke-dasharray="7 93" stroke-width="2" stroke-linecap="round" fill="none"/>
        <text class="at-anno" x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}">${label}</text>
      </g>`;
    }
    return `<article class="at-scene" data-world="${mode}">
      <h4 class="at-world-title">${name}</h4>
      <svg class="at-space" viewBox="0 0 720 334" role="group" aria-label="${name}의 복사 경로">
        <defs>
          <linearGradient id="${id}paper" x2="0" y2="1"><stop stop-color="#fffefa"/><stop offset="1" stop-color="#eef4ed"/></linearGradient>
          <radialGradient id="${id}aura"><stop stop-color="#f9c948" stop-opacity=".69"/><stop offset="1" stop-color="#f9c948" stop-opacity="0"/></radialGradient>
          <radialGradient id="${id}sun" cx=".37" cy=".33" r=".85"><stop stop-color="#fff3aa"/><stop offset="1" stop-color="#efbd45"/></radialGradient>
          <linearGradient id="${id}sea" x1="0" y1="0" x2=".75" y2="1"><stop stop-color="#b1dcd5"/><stop offset=".45" stop-color="#6caec5"/><stop offset="1" stop-color="#3485aa"/></linearGradient>
          <linearGradient id="${id}land" x2=".15" y2="1"><stop stop-color="#b0c989"/><stop offset=".45" stop-color="#92b47a"/><stop offset="1" stop-color="#76a66e"/></linearGradient>
          <linearGradient id="${id}air" x2="0" y2="1"><stop stop-color="#b9dce6" stop-opacity=".84"/><stop offset="1" stop-color="#d7e8ec" stop-opacity=".82"/></linearGradient>
          <clipPath id="${id}coast"><path d="${surface}"/></clipPath>
          ${Object.entries(branchColors).map(([kind,color])=>`<marker id="${id}${kind}" viewBox="0 0 16 12" refX="12" refY="6" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0 16 6 0 12 3 6Z" fill="${color}"/></marker>`).join('')}
        </defs>
        <rect width="720" height="334" fill="url(#${id}paper)"/>
        <g aria-hidden="true">
          <circle cx="115" cy="53" r="56" fill="url(#${id}aura)"/>
          <circle cx="115" cy="53" r="29" fill="url(#${id}sun)" stroke="#d8a843" stroke-width="1.6"/>
          ${Array.from({length:14},(_,i)=>`<path d="M115 18v-5" transform="rotate(${i*360/14} 115 53)" stroke="#e4b557" opacity=".75" stroke-width="2" stroke-linecap="round"/>`).join('')}
          <path d="M13 307Q365 247 707 286L695 314Q385 276 35 332Z" fill="#d8c59c" stroke="#a49473" stroke-width="1.6"/>
          <path d="M13 307Q365 247 707 286L703 293Q366 255 20 315Z" fill="#a7ad7c" opacity=".75"/>
          <g clip-path="url(#${id}coast)">
            <rect x="0" y="204" width="720" height="110" fill="url(#${id}sea)"/>
            <g opacity=".39" fill="none" stroke="#d6f0e5" stroke-linecap="round">${Array.from({length:90},(_,i)=>{const x=(i*163)%705,y=219+(i*19)%96;return `<path d="M${x} ${y}q${5+i%9} -2 ${12+i%21} -3"/>`;}).join('')}</g>
            <g fill="url(#${id}land)" stroke="#e0dfb1" stroke-width="2" stroke-linejoin="round">
              <path d="M-9 213 325 204 313 211 325 215 300 219 283 223 285 228 259 232 250 240 236 242 229 248 205 253 190 251 173 257 167 261 146 263 141 269 133 269 124 275 103 277 96 281 68 284 44 292 21 289-9 306Z"/>
              <path d="M331 209q10 1 22 5l-11 7-14 2 4 6-10 6-9 0 2 7-7 3-4-9 5-7 8-5-1-6Z"/>
              <path d="m434 210 31 2 14 3 16-4 15 2-5 6-11 3-11-3-9 3-12-5-13 2Z"/>
              <path d="m454 222 6 4-8 8-21 4-15 8-25 4-17 8-15-1 6-6 18 0 9-6 16-3 11-7 19-4Z"/>
              <path d="m360 258 10-3 7 3-8 5-8 0Zm-4 2-5 9-12 3-3-5 10-5Z"/>
              <path d="m266 268 3 4-8 12-7 1 2-6Zm-15 22 2 2-3 5-3-2Z"/>
            </g>
            <g fill="none" stroke-linecap="round" opacity=".75">
              <path d="M19 270q45-20 90-21t99-20m-134 31q32-7 47-14m18 0q16-12 40-14m-50 30q22-6 43-13" stroke="#a5b486" stroke-width="4"/>
              <path d="M11 271q86-36 127-34t91-14m-46 19q18-4 23-9m-119 35q39-9 48-18" stroke="#d5d2a5" stroke-width="2"/>
              <path d="M141 242q22-5 37-4t24-3q8-2 17-1l13-6" stroke="#87aba4" stroke-width="1.4"/>
            </g>
          </g>
          <path d="${surface}" fill="none" stroke="#769b91" stroke-width="1.25"/>
        </g>
        ${withAir?`<g class="at-air-on"><path d="M32 136Q348 80 682 119L692 156Q351 117 22 173Z" fill="url(#${id}air)" stroke="#78a6b2" stroke-width="1.6"/><text x="45" y="160" class="at-anno" fill="#355c69">대기</text></g>`:''}
        ${route('sunlight','M131 80 221 244','solar','태양 복사',90,210)}
        ${withAir
          ?route('absorb','M339 232 374 140','infra','지표 복사',321,198,'end')+
           route('upward','M388 111 422 36','infra','우주로',385,73,'end')+
           route('downward','M451 141 488 228','infra','지표로',481,187,'start')+
           route('window','M556 234 592 41','infra','직접 방출',711,80,'end')
          :route('escape','M339 232 422 36','infra','지표 복사',441,123,'start')}
        <text class="at-region" x="700" y="31" text-anchor="end">우주</text><text class="at-region" x="67" y="315">지표</text>
      </svg></article>`;
  }

  root.innerHTML = `
    <style>
      #atmosphere .at-layout{display:grid;grid-template-columns:minmax(0,1.85fr) minmax(248px,1fr);align-items:stretch;gap:16px}
      #atmosphere .at-card{background:var(--panel,#17212a);border:1px solid var(--line,#3b4049);border-radius:17px;min-width:0;overflow:hidden}
      #atmosphere .at-figure{margin:0;display:flex;flex-direction:column;container:at-stage / inline-size}
      #atmosphere .at-top{display:flex;align-items:center;justify-content:space-between;gap:9px 14px;padding:15px 18px;flex-wrap:wrap}
      #atmosphere .at-title{margin:0;font-size:1rem;font-weight:700;line-height:1.35;color:var(--ink,#f5f6f8)}
      #atmosphere button{font:inherit;cursor:pointer}
      #atmosphere .at-switch{display:inline-flex;padding:3px;border-radius:10px;background:#0f161c;border:1px solid #3c414a;gap:3px}
      #atmosphere .at-switch button{border:0;border-radius:7px;color:#b4bac7;background:transparent;padding:6px 11px;min-height:32px;font-size:.85rem;line-height:1.2;font-weight:650}
      #atmosphere .at-switch button[aria-pressed="true"]{color:#f5f6f7;background:#4d535f}
      #atmosphere button:focus-visible{outline:3px solid #6fb3e6;outline-offset:2px}
      #atmosphere .at-scenes{display:grid;background:#fbfcf7}
      #atmosphere .at-scene{container-type:inline-size;min-width:0}
      #atmosphere .at-world-title{display:none}
      #atmosphere .at-figure[data-air="no"] [data-world="yes"],#atmosphere .at-figure[data-air="yes"] [data-world="no"]{display:none}
      #atmosphere .at-figure[data-air="compare"] .at-scenes{grid-template-columns:1fr 1fr;gap:1px;background:#bbcbc8}
      #atmosphere .at-figure[data-air="compare"] .at-world-title{display:block;margin:0;background:#ebf0e9;color:#353942;padding:6px 12px;text-align:center;font-size:.95rem}
      #atmosphere .at-space{display:block;width:100%;height:auto;background:#fffefa}
      #atmosphere .at-space text{font-family:inherit}
      #atmosphere .at-space .at-anno{font-weight:700;font-size:20px;paint-order:stroke;stroke:#f9fbf1;stroke-width:3px;stroke-linejoin:round}
      #atmosphere .at-route{cursor:pointer}
      #atmosphere .at-route[aria-pressed="true"] .at-hit{stroke:#c68132;stroke-opacity:.22}
      #atmosphere .at-route:focus-visible{outline:none}
      #atmosphere .at-route:hover .at-hit,#atmosphere .at-route:focus-visible .at-hit{stroke:#575e6c;stroke-opacity:.24}
      #atmosphere .at-figure[data-inspecting] .at-route[aria-pressed="false"]{opacity:.41}
      #atmosphere .at-space .at-region{fill:#393d46;font-size:19px;font-weight:700;paint-order:stroke;stroke:#f8f9ea;stroke-width:2.5px}
      #atmosphere .at-tracer{opacity:0}
      #atmosphere .at-route[aria-pressed="true"] .at-tracer{opacity:1;animation:atmos-flow 1.6s linear infinite}
      @keyframes atmos-flow{from{stroke-dashoffset:4}to{stroke-dashoffset:-96}}
      @container(max-width:310px){#atmosphere .at-space .at-anno,#atmosphere .at-space .at-region{font-size:32px}}
      @media(prefers-reduced-motion:reduce){#atmosphere .at-tracer{display:none}}
      @container(min-width:311px) and (max-width:450px){#atmosphere .at-space .at-anno,#atmosphere .at-space .at-region{font-size:29px}}
      @container at-stage (max-width:642px){#atmosphere .at-figure[data-air="compare"] .at-scenes{grid-template-columns:1fr}#atmosphere .at-world-title{font-size:.87rem}}
      #atmosphere .at-legend{margin:0;display:flex;flex-wrap:wrap;gap:7px 18px;padding:12px 18px 0;color:var(--muted,#b8bec9);font-size:.82rem}
      #atmosphere .at-legend span{display:inline-flex;align-items:center;gap:7px}
      #atmosphere .at-line{width:22px;height:3px;position:relative;background:currentColor;border-radius:3px}
      #atmosphere .at-line::after{content:"";position:absolute;right:-1px;top:-2px;border-left:5px solid;border-top:3.5px solid transparent;border-bottom:3.5px solid transparent}
      #atmosphere .at-path-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:13px 18px 0}
      #atmosphere .at-path-controls button{font-size:.9rem;line-height:1.3;color:var(--ink);border:1px solid #575e6c;background:#253543;border-radius:7px;padding:8px 12px;min-height:40px}
      #atmosphere .at-path-controls .at-overview{background:transparent;color:var(--muted)}
      #atmosphere .at-caption{margin:0;padding:9px 18px 16px;font-size:.95rem;line-height:1.6;color:var(--ink,#e6e8ec)}
      #atmosphere .at-caption strong{color:var(--blue)}
      #atmosphere .at-quiz{padding:18px;display:flex;flex-direction:column;gap:13px}
      #atmosphere .at-qhead{display:flex;align-items:center;justify-content:space-between;gap:10px}
      #atmosphere .at-qhead span{font-size:.86rem;font-weight:700;line-height:1.4;font-variant-numeric:tabular-nums;color:#c1c6d0}
      #atmosphere .at-prompt{margin:0;font-size:clamp(1rem,1.5vw,1.18rem);font-weight:650;line-height:1.55;color:var(--ink,#f0f1f3);word-break:keep-all}
      #atmosphere .at-options{display:grid;gap:7px}
      #atmosphere .at-choice{display:flex;align-items:center;gap:10px;text-align:left;width:100%;padding:9px 12px;border:1px solid #494f5b;border-radius:9px;background:#1a252f;color:#e8eaee;font-size:.94rem;line-height:1.4;min-height:42px}
      #atmosphere .at-choice:hover:not(:disabled){border-color:#8e97aa;background:#23323f}
      #atmosphere .at-choice::before{content:"";width:12px;height:12px;border:1.5px solid #8890a0;border-radius:50%;flex:0 0 auto}
      #atmosphere .at-choice[aria-pressed="true"]::before{background:currentColor;box-shadow:inset 0 0 0 3px #1c2833}
      #atmosphere .at-choice[data-result="right"]{border-color:#73cbb8;color:#b8f2dd;background:#1e2b36}
      #atmosphere .at-choice[data-result="wrong"]{border-color:#e29884;color:#ffd0b7;background:#3c2b31}
      #atmosphere .at-choice:disabled{cursor:default}
      #atmosphere .at-feedback{color:var(--muted,#c8cdd6);border-left:2px solid #6fb3e6;padding:0 0 0 10px;line-height:1.58;margin:0;font-size:.89rem}
      #atmosphere .at-feedback:empty,#atmosphere [hidden]{display:none!important}
      #atmosphere .at-next{align-self:flex-start;border:1px solid #5e6675;border-radius:8px;background:#263644;color:#eef0f3;min-height:36px;padding:6px 12px;font-size:.85rem;font-weight:650;margin-top:auto}
      @media(max-width:1020px){#atmosphere .at-layout{grid-template-columns:minmax(0,1fr)}}
      @media(max-width:480px){#atmosphere .at-layout{gap:10px}#atmosphere .at-top,#atmosphere .at-quiz{padding:13px}#atmosphere .at-switch button{padding:6px 8px;min-height:38px}#atmosphere .at-legend,#atmosphere .at-path-controls{padding-left:13px}#atmosphere .at-caption{padding-left:13px;padding-right:13px}#atmosphere .at-legend{font-size:.85rem;gap:7px 11px}}
    </style>
    <div class="at-layout">
      <figure class="at-card at-figure" data-air="no">
        <div class="at-top">
          <h3 class="at-title">복사 경로 비교</h3>
          <div class="at-switch" role="group" aria-label="지구의 대기 조건">
            <button type="button" data-air="no" aria-pressed="true">대기 없음</button>
            <button type="button" data-air="yes" aria-pressed="false">대기 있음</button><button type="button" data-air="compare" aria-pressed="false">두 조건 비교</button>
          </div>
        </div>
        <div class="at-scenes">${scene(false)}${scene(true)}</div>
        <figcaption>
          <div class="at-legend">
            <span><i class="at-line" style="color:#ffce68" aria-hidden="true"></i>태양 복사</span>
            <span><i class="at-line" style="color:#ff907e" aria-hidden="true"></i>지구 복사(적외선)</span>
          </div>
          <div class="at-path-controls">
            <button class="at-follow" type="button">경로 따라가기</button>
            <button class="at-overview" type="button" hidden>전체 경로 보기</button>
          </div>
          <p class="at-caption" aria-live="polite"></p>
        </figcaption>
      </figure>
      <section class="at-card at-quiz" aria-labelledby="at-q-title">
        <div class="at-qhead"><h3 class="at-title" id="at-q-title">예상해 보기</h3><span class="at-count"></span></div>
        <p class="at-prompt"></p>
        <div class="at-options" role="group" aria-label="예상 선택"></div>
        <p class="at-feedback" role="status"></p>
        <button class="at-next" type="button" hidden></button>
      </section>
    </div>`;

  const figure = root.querySelector(".at-figure");
  const switches = root.querySelectorAll(".at-switch button");
  const caption = root.querySelector(".at-caption");
  const diagram = root.querySelector(".at-scenes");
  const follow = root.querySelector(".at-follow");
  const overview = root.querySelector(".at-overview");
  let inspected = null;
  function inspect(id) {
    const comparing = figure.dataset.air === "compare";
    if (comparing && id === "escape") id = "window";
    inspected = id;
    const order = visibleRoutes[figure.dataset.air];
    const position = order.indexOf(id);
    figure.toggleAttribute("data-inspecting", Boolean(id));
    for (const entry of diagram.querySelectorAll("[data-route]")) {
      entry.setAttribute("aria-pressed", String(entry.dataset.route === id || (comparing && id === "window" && entry.dataset.route === "escape")));
    }
    follow.textContent = id ? (position === order.length - 1 ? "첫 경로부터 보기" : "다음 경로 보기") : "경로 따라가기";
    overview.hidden = !id;
    if (id) {
      const heading = document.createElement("strong");
      heading.textContent = `${position + 1}/${order.length}　${routes[id][0]}　`;
      const message = comparing && id === "window"
        ? "대기가 없으면 지표 적외선이 모두 우주로 나갑니다. 대기가 있으면 일부만 직접 나가고, 나머지는 대기에 흡수됩니다."
        : routes[id][1];
      caption.replaceChildren(heading, message);
    } else {
      caption.textContent = "화살표를 누르거나 ‘경로 따라가기’를 선택해 에너지가 어디에서 어디로 이동하는지 확인해 보세요.";
    }
  }
  follow.addEventListener("click", () => {
    const order = visibleRoutes[figure.dataset.air];
    inspect(order[(order.indexOf(inspected) + 1) % order.length]);
  });
  overview.addEventListener("click", () => { inspect(null); follow.focus(); });
  diagram.addEventListener("click", event => {
    const route = event.target.closest("[data-route]");
    if (route) inspect(route.dataset.route);
  });
  diagram.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const route = event.target.closest("[data-route]");
    if (!route) return;
    event.preventDefault();
    inspect(route.dataset.route);
  });
  function setAtmosphere(value) {
    figure.dataset.air = value;
    for (const button of switches) {
      button.setAttribute("aria-pressed", String(button.dataset.air === value));
    }
    inspect(null);

  }
  for (const button of switches) {
    button.addEventListener("click", () => setAtmosphere(button.dataset.air));
  }

  const options = root.querySelector(".at-options");
  const feedback = root.querySelector(".at-feedback");
  const next = root.querySelector(".at-next");
  let index = 0;
  function showQuestion() {
    const question = questions[index];
    root.querySelector(".at-count").textContent = `${index + 1} / ${questions.length}`;
    root.querySelector(".at-prompt").textContent = question.prompt;
    options.innerHTML = question.answers.map((answer, i) =>
      `<button type="button" class="at-choice" aria-pressed="false" data-choice="${i}">${answer}</button>`
    ).join("");
    feedback.textContent = "";
    next.hidden = true;
  }
  options.addEventListener("click", event => {
    const selected = event.target.closest("button[data-choice]");
    if (!selected || selected.disabled) return;
    const question = questions[index];
    const answer = Number(selected.dataset.choice);
    const correct = answer === question.correct;
    for (const choice of options.children) {
      choice.setAttribute("aria-pressed", String(choice === selected));
      delete choice.dataset.result;
      choice.disabled = correct;
    }
    selected.dataset.result = correct ? "right" : "wrong";
    feedback.textContent = correct ? question.explanation : question.hints[answer];
    if (correct) {
      setAtmosphere("compare");
      inspect("downward");
      next.textContent = index === questions.length - 1 ? "다시 예상하기" : "다음 질문";
      next.hidden = false;
    }
  });
  next.addEventListener("click", () => {
    index = (index + 1) % questions.length;
    if (index === 0) setAtmosphere("no");
    showQuestion();
    options.firstElementChild.focus();
  });
  setAtmosphere("no");
  showQuestion();
})();
