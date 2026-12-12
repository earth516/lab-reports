(() => {
  'use strict';
  const root = document.getElementById('budget');
  if (!root) return;

  // Fluxes share the textbook's scale: incoming solar radiation at the top of the atmosphere = 100.
  // The atmosphere ledger includes the net convective/conductive and latent heat transfers.
  const flux = {
    solar: { label: '들어오는 태양 복사', amount: 100, kind: 'sun', info: '태양에서 지구계로 들어오는 복사 에너지의 양을 100으로 놓습니다.' },
    cloudReflect: { label: '대기·구름의 반사', amount: 25, kind: 'sun', info: '대기와 구름에서 반사된 태양 복사가 우주로 돌아갑니다.' },
    groundReflect: { label: '지표면의 반사', amount: 5, kind: 'sun', info: '지표면에서 반사된 태양 복사가 우주로 돌아갑니다.' },
    window: { label: '대기의 창', amount: 4, kind: 'ir', info: '지표 복사의 일부는 대기에 흡수되지 않고 대기의 창을 통해 우주로 직접 나갑니다.' },
    skyEmit: { label: '대기·구름의 우주 방출', amount: 66, kind: 'ir', info: '대기와 구름이 방출한 적외선 중 우주로 나가는 양입니다.' },
    skySun: { label: '대기·구름의 태양 복사 흡수', amount: 25, kind: 'sun', info: '대기와 구름은 태양 복사 에너지의 일부를 흡수합니다.' },
    groundSun: { label: '지표면의 태양 복사 흡수', amount: 45, kind: 'sun', info: '대기를 통과한 태양 복사 중 지표면이 흡수하는 양입니다.' },
    skyIR: { label: '대기에 흡수되는 지표 복사', amount: 100, kind: 'ir', info: '지표에서 방출한 적외선 중 대기가 흡수하는 부분입니다. 나머지는 대기의 창을 통과합니다.' },
    down: { label: '대기의 재복사', amount: 88, kind: 'ir', info: '대기가 지표면을 향해 방출한 적외선을 지표면이 흡수합니다.' },
    sensible: { label: '대류와 전도', amount: 8, kind: 'heat', info: '따뜻한 지표면에서 대기로 대류와 전도를 통해 열이 이동합니다.' },
    latent: { label: '숨은열', amount: 21, kind: 'heat', info: '지표에서 물이 증발하며 흡수한 에너지가 대기 중에서 응결할 때 방출됩니다.' }
  };
  const boundaries = {
    earth: { name: '지구 전체', tab: '우주', incoming: ['solar'], outgoing: ['cloudReflect', 'groundReflect', 'window', 'skyEmit'], question: 'window',
      insight: '반사된 태양 복사 30과 우주로 나가는 지구 복사 70을 합하면 100입니다. 지표면과 대기 사이의 교환은 지구 안에서 일어납니다.' },
    air: { name: '대기', tab: '대기', incoming: ['skySun', 'skyIR', 'sensible', 'latent'], outgoing: ['skyEmit', 'down'], question: 'skyEmit',
      insight: '대기와 구름은 태양 복사와 지표에서 온 에너지를 받습니다. 대기가 우주로 방출하는 양과 지표로 재복사하는 양의 합은 154입니다.' },
    ground: { name: '지표면', tab: '지표', incoming: ['groundSun', 'down'], outgoing: ['skyIR', 'window', 'sensible', 'latent'], question: 'down',
      insight: '지표 복사 104는 대기에 흡수되는 100과 우주로 직접 나가는 4로 나뉩니다. 지표면은 대류·전도와 숨은열로도 에너지를 내보냅니다.' }
  };
  const colors = { sun: '#ffd070', ir: '#ff907d', heat: '#79d8d4' };
  let boundary = 'earth';
  let selected = null;
  let challenge = false;
  let solved = false;
  const directions = {
    solar:'태양 → 지구계', cloudReflect:'태양 → 대기·구름 → 우주', groundReflect:'태양 → 지표 → 우주',
    groundSun:'태양 → 지표', skySun:'태양 → 대기·구름', skyIR:'지표 → 대기', window:'지표 → 우주',
    skyEmit:'대기·구름 → 우주', down:'대기 → 지표', sensible:'지표 → 대기', latent:'지표 → 대기',
    reflected:'대기·구름 및 지표 → 우주', emitted:'대기·구름 및 지표 → 우주', surfaceIR:'지표 → 대기 및 우주'
  };

  const style = document.createElement('style');
  style.textContent = `
    #budget .eb-wrap{color:var(--ink,#f5f6f8);max-width:100%;min-width:0}
    #budget .eb-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 12px}
    #budget .eb-boundaries{display:flex;gap:4px;padding:4px;border-radius:13px;background:#161f26;border:1px solid #3e434d}
    #budget .eb-boundaries button{flex:1}
    #budget .eb-boundaries button,#budget .eb-mode,#budget .eb-check{font:inherit;cursor:pointer;border-radius:9px;font-weight:700}
    #budget .eb-boundaries button{color:#bfc4cf;background:transparent;border:0;padding:8px 15px;font-size:.9rem}
    #budget .eb-boundaries button[aria-pressed=true]{background:#3d566c;color:#fff}
    #budget .eb-mode,#budget .eb-check{border:1px solid #697284;color:#f4f5f7;background:#2a3c4b;padding:8px 14px;font-size:.86rem}
    #budget .eb-mode[aria-pressed=true]{background:#3f596f}
    #budget .eb-diagram{border:1px solid #585f6d;background:#fefcf5;border-radius:14px;overflow:hidden}
    #budget .eb-maptools{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#f7f2e7;color:#373c45;padding:8px 14px;border-bottom:1px solid #d7d5c9;line-height:1.45}
    #budget .eb-maptools p{margin:0;font-size:.93rem}
    #budget .eb-maptools button{font:inherit;font-size:.88rem;border:1px solid #adb9b3;color:#363a43;background:#fffdf6;border-radius:7px;white-space:nowrap;min-height:38px;padding:5px 11px}
    #budget .eb-maptools button:hover{background:#e7f2ef}
    #budget .eb-viewport{max-width:100%;overflow:auto;overscroll-behavior-x:contain;scrollbar-color:#838b9b #e6ebdf}
    #budget .eb-viewport svg{width:100%;height:auto;display:block;font-family:inherit}
    #budget .eb-viewport.eb-enlarged svg{min-width:max(1040px,140%)}
    #budget .eb-viewport text{font-family:inherit}
    #budget .eb-region{font-size:38px;fill:#292c33;font-weight:700}
    #budget .eb-annotation{font-size:29px;font-weight:700;fill:#24272e;stroke:#fffefa;stroke-width:3;stroke-opacity:.75;paint-order:stroke;stroke-linejoin:round}
    #budget .eb-quantity{font-size:32px;fill:#18222a;font-weight:700;font-variant-numeric:tabular-nums}
    #budget .eb-bracket{fill:none;stroke:#393d46;stroke-width:3;stroke-linecap:round}
    #budget .eb-hit{fill:none;stroke:transparent}
    #budget .eb-flow,#budget .eb-label{cursor:pointer;transition:opacity .18s}
    #budget .eb-flow.eb-faded{opacity:.34}
    #budget .eb-label.eb-faded{opacity:.67}
    #budget .eb-flow:focus-visible{outline:none}
    #budget .eb-flow:focus-visible:not(.eb-selected),#budget .eb-halo{filter:drop-shadow(0 0 3px #3a5267)}
    #budget .eb-halo{pointer-events:none}
    #budget .eb-label.eb-selected .eb-annotation{fill:#2e4152;stroke:#fffbcb;stroke-width:7}
    #budget .eb-flow:hover,#budget .eb-label:hover{opacity:1}
    #budget .eb-legend{display:flex;flex-wrap:wrap;gap:7px 15px;align-items:center;padding:10px 14px;border-top:1px solid #d5d3c6;background:#f7f2e7;font-size:.87rem;color:#3c414a}
    #budget .eb-key{display:inline-flex;align-items:center;gap:6px}
    #budget .eb-key::before{content:'';height:5px;width:15px;background:var(--key);border:1px solid #68645a;border-radius:2px}
    #budget .eb-scale{margin-left:auto;color:#454b56}
    @keyframes eb-flash{0%,50%,100%{filter:none}25%,75%{filter:brightness(1.12) drop-shadow(0 0 4px #fff) drop-shadow(0 0 10px #ffc400) drop-shadow(0 0 16px #ffd84d)}}
    #budget .eb-flow.eb-flash{animation:eb-flash .55s ease-in-out 3}
    @media(prefers-reduced-motion:reduce){#budget .eb-flow,#budget .eb-label{transition:none}#budget .eb-flow.eb-flash{animation:none}}
    #budget .eb-detail{margin:10px 0 14px;color:#d2d6dd;font-size:.91rem;line-height:1.55;min-height:1.6em;overflow-wrap:anywhere}
    #budget .eb-column{padding:14px 16px;background:#1b2731;border:1px solid #3d424d;border-radius:14px;min-width:0}
    #budget .eb-column h3{font-family:inherit;display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0 0 10px;color:#eef0f3;font-size:1rem}
    #budget .eb-total{color:#edeff2;font-size:1.05rem;font-weight:700;line-height:1.3;font-variant-numeric:tabular-nums}
    #budget .eb-list{display:grid;gap:2px}
    #budget .eb-flux{width:100%;text-align:left;display:flex;align-items:center;gap:8px;justify-content:space-between;background:transparent;color:#dde0e5;border:1px solid transparent;border-radius:7px;padding:5px 6px;font:inherit;font-size:.88rem;line-height:1.38;cursor:pointer}
    #budget .eb-flux .eb-lab{display:flex;align-items:baseline;gap:7px}
    #budget .eb-lab:before{content:'';display:inline-block;flex:0 0 8px;width:8px;height:3px;transform:translateY(-3px);background:var(--key)}
    #budget .eb-num{color:var(--key);font-family:inherit;font-weight:750;font-variant-numeric:tabular-nums}
    #budget .eb-flux:hover,#budget .eb-flux[aria-pressed=true]{background:#273745;border-color:#505663}
    #budget .eb-equation{padding:10px 6px 0;margin:9px 0 0;border-top:1px solid #40454f;color:#ced2da;font-size:.91rem;font-weight:700;line-height:1.45}
    #budget .eb-notes{margin:12px 0 0;padding:13px 16px;border-left:3px solid #6fb3e6;background:#1f2c38;color:#e1e3e8;line-height:1.65;font-size:.91rem;border-radius:0 10px 10px 0}
    #budget .eb-form label{display:block;margin-bottom:8px;font-weight:700}
    #budget .eb-fieldrow{display:flex;flex-wrap:wrap;gap:7px;align-items:center}
    #budget .eb-fieldrow input{font:inherit;color:#f6f7f8;background:#18232c;padding:8px 9px;width:100px;max-width:100%;border:1px solid #717a8c;border-radius:7px}
    #budget .eb-feedback{margin:6px 0 0}
    #budget .eb-feedback:empty{display:none}
    #budget button:focus-visible,#budget input:focus-visible{outline:3px solid #d4d7de;outline-offset:2px}
    @media(max-width:560px){#budget .eb-column{padding:11px 9px}#budget .eb-flux{padding:5px 2px;font-size:.9rem}#budget .eb-column h3{font-size:.91rem}#budget .eb-legend{font-size:.82rem}#budget .eb-boundaries button{padding:8px 10px}#budget .eb-scale{margin-left:0}#budget .eb-toolbar{gap:7px}}
    #budget .eb-stage{display:grid;grid-template-columns:minmax(0,2.85fr) minmax(254px,1fr);gap:14px;align-items:start}
    #budget .eb-aside{min-width:0;border:1px solid #3f444e;border-radius:13px;background:#17212a;padding:15px}
    #budget .eb-aside label{font-size:.9rem;font-weight:700}
    #budget .eb-picker{display:block;width:100%;margin:5px 0 10px;background:#11181e;color:var(--ink);border:1px solid #616978;border-radius:7px;padding:8px;min-height:40px;font:inherit;font-size:.92rem}
    #budget .eb-route{font-size:1.04rem;line-height:1.45;font-weight:700;color:#f5d79e;margin:0}
    #budget .eb-detail{margin:5px 0 0;min-height:0}
    #budget .eb-notes{margin-top:12px;padding:9px 12px}
    #budget .eb-actions{display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-left:auto}
    #budget .eb-budget{display:grid;gap:9px;margin-top:12px}
    #budget .eb-budget .eb-column{padding:10px 11px}
    #budget .eb-budget .eb-column h3{font-size:.95rem;margin-bottom:6px}
    #budget .eb-budget .eb-equation{font-size:.86rem;padding-top:7px;margin-top:6px}
    #budget .eb-verdict{margin:0;padding:9px 11px;border-radius:9px;background:#1b262f;border:1px solid #46637c;color:#a9ded8;font-weight:700;font-size:1.02rem;line-height:1.5;font-variant-numeric:tabular-nums}
    #budget .eb-verdict small{display:block;color:var(--muted);font-weight:400;font-size:.82rem}
    #budget .eb-picker-head{margin-top:14px;padding-top:12px;border-top:1px solid #3f444e}
    #budget .eb-actions button[aria-pressed="true"]{border-color:#6fb3e6;background:#2d4051}
    #budget .eb-focus,#budget .eb-close{font:inherit;font-size:.88rem;background:#1e2a34;color:#e5e7ec;border:1px solid #565d6b;border-radius:8px;min-height:39px;padding:6px 12px}
    #budget .eb-chapterdialog{width:100vw;height:100dvh;max-width:none;max-height:none;border:0;margin:0;padding:12px;background:#11181e;color:var(--ink);overflow:auto}
    #budget .eb-chapterdialog::backdrop{background:#0d1216}
    #budget .eb-dialogbar{display:flex;align-items:center;justify-content:space-between;margin:0 0 9px}
    #budget .eb-dialogbar h3{margin:0;font-size:1.15rem}
    #budget .eb-chapterdialog .eb-stage{max-width:1720px;margin:auto}
    #budget .eb-chapterdialog .eb-viewport:not(.eb-enlarged) svg{max-height:calc(100dvh - 223px)}
    #budget .eb-chapterdialog .eb-focus{display:none}
    @media(min-width:821px){#budget .eb-aside{position:sticky;top:12px}}
    @media(max-width:820px){
      #budget .eb-stage{display:grid;grid-template-columns:minmax(0,1fr);gap:6px}
      #budget .eb-aside{display:contents}
      #budget .eb-boundaries{grid-row:1}
      #budget .eb-picker-head{grid-row:2;margin-top:0;padding-top:0;border-top:0}
      #budget .eb-aside>div[aria-live]{grid-row:3}
      #budget .eb-budget{grid-row:5;margin-top:4px}
      #budget .eb-notes{grid-row:6}
      #budget .eb-aside>div[aria-live]:has(.eb-route:empty){display:none}
      #budget .eb-diagram{width:100%;grid-row:4}
      #budget .eb-stage[data-mode=quiz] .eb-notes{grid-row:4;margin:0}
      #budget .eb-stage[data-mode=quiz] .eb-diagram{grid-row:5}
      #budget .eb-stage[data-mode=quiz] .eb-budget{grid-row:6}
      #budget .eb-aside>div[aria-live]:has(.eb-route:not(:empty)){border:1px solid #3f444e;background:#17212a;padding:8px 11px;border-radius:8px}
      #budget .eb-toolbar{gap:7px;margin-bottom:8px}
      #budget .eb-actions button{font-size:.82rem;padding:5px 9px}
      #budget .eb-picker-head{display:flex;align-items:center;gap:10px}
      #budget .eb-picker-head label{flex:none}#budget .eb-picker{margin:0;min-width:0}
      #budget .eb-route{margin-top:7px}
      #budget .eb-viewport.eb-enlarged{max-height:min(55dvh,530px)}
      #budget .eb-maptools{padding:6px 9px}
      #budget .eb-maptools p{font-size:.83rem}
    }
  `;
  document.head.append(style);
  root.innerHTML = `<div class="eb-wrap">
    <div class="eb-toolbar">
      <div class="eb-actions"><button type="button" class="eb-mode"></button><button type="button" class="eb-focus" aria-haspopup="dialog">수업 화면</button></div>
    </div>
    <div class="eb-stage">
    <div class="eb-diagram">
      <div class="eb-maptools"><p class="eb-maphelp"></p><button type="button" class="eb-zoom"></button></div>
      <div class="eb-viewport" tabindex="0" role="region" aria-label="지구 열수지 그림">
        <svg class="eb-svg" viewBox="0 0 1200 670" role="group" aria-label="지구 열수지. 화살표를 선택해 에너지 경로를 확인하세요."></svg>
      </div>
    </div>
    <aside class="eb-aside" aria-label="우주·대기·지표의 흡수와 방출">
      <div class="eb-boundaries" role="group" aria-label="흡수와 방출을 확인할 곳">
        ${Object.entries(boundaries).map(([key, value]) => `<button type="button" data-eb-boundary="${key}">${value.tab}</button>`).join('')}
      </div>
      <div class="eb-budget"></div>
      <div class="eb-notes"></div>
      <div class="eb-picker-head"><label for="eb-path">경로 선택</label><select id="eb-path" class="eb-picker"></select></div>
      <div aria-live="polite"><p class="eb-route"></p><p class="eb-detail"></p></div>
    </aside></div>
    <dialog class="eb-chapterdialog" aria-label="지구 열수지 수업 화면"><div class="eb-dialogbar"><h3>지구 열수지</h3><form method="dialog"><button class="eb-close" autofocus>수업 화면 닫기</button></form></div></dialog>
  </div>`;
  const $ = selector => root.querySelector(selector);
  const svg = $('.eb-svg');
  function amountOf(key) {
    return flux[key].amount;
  }
  const sum = keys => keys.reduce((total, key) => total + amountOf(key), 0);
  const getValue = key => challenge && !solved && key === boundaries[boundary].question ? '?' : amountOf(key);

  const view = $('.eb-viewport');
  const zoom = $('.eb-zoom');
  const context = {
    reflected: {label:'지구의 반사', members:['cloudReflect','groundReflect'], info:'우주로 돌아가는 태양 복사는 대기와 구름에서 반사된 25와 지표면에서 반사된 5를 합한 30입니다.'},
    emitted: {label:'우주로 나가는 지구 복사', members:['window','skyEmit'], info:'우주로 나가는 지구 복사 70은 대기와 구름이 방출한 양과 대기의 창을 통해 나간 양을 합한 값입니다.'},
    surfaceIR: {label:'지표면의 복사', members:['skyIR','window'], info:'지표면이 내보낸 적외선은 대기에 흡수되는 경로와 대기의 창을 통과하는 경로로 나뉩니다.'}
  };
  const flowName = key => (context[key] || flux[key]).label;
  const picker = $('.eb-picker');
  picker.add(new Option('전체 경로 보기', ''));
  for (const key of ['solar','reflected','cloudReflect','groundReflect','skySun','groundSun','surfaceIR','skyIR','window','skyEmit','emitted','down','sensible','latent']) {
    picker.add(new Option(flowName(key), key));
  }
  const stage = $('.eb-stage');
  const toolbar = $('.eb-toolbar');
  const dialog = $('.eb-chapterdialog');

  // 대기의 창 is a smooth branch of the vertical surface-radiation trunk. Its upper
  // edge always leaves the trunk at the fork, so the notch beside "대기에 흡수"
  // stays fixed; the width grows with √(value ÷ 4), so 16 stays narrower than 88.
  const windowFork = [1072, 648], windowTip = [1165, 215];
  const windowStart = [Math.sin(25 * Math.PI / 180), -Math.cos(25 * Math.PI / 180)];
  const windowEnd = [Math.sin(7.6 * Math.PI / 180), -Math.cos(7.6 * Math.PI / 180)];
  const leftOf = ([x, y]) => [y, -x];
  const pt = ([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1);
  function windowCurve(scale) {
    const k = Math.sqrt(scale), width = 14 * k, headLength = 32 * k;
    const n = leftOf(windowStart);
    const p0 = [windowFork[0] - width / 2 * n[0], windowFork[1] - width / 2 * n[1]];
    const p3 = [windowTip[0] - headLength * windowEnd[0], windowTip[1] - headLength * windowEnd[1]];
    const p1 = [p0[0] + 140 * windowStart[0], p0[1] + 140 * windowStart[1]];
    const p2 = [p3[0] - 210 * windowEnd[0], p3[1] - 210 * windowEnd[1]];
    return { k, width, p0, p1, p2, p3 };
  }
  function windowCenter(scale) {
    const { p0, p1, p2 } = windowCurve(scale);
    return `M${pt(p0)} C${pt(p1)} ${pt(p2)} ${pt(windowTip)}`;
  }

  // Coordinates match the supplied 1536 × 946 classroom figure. The first path in
  // each entry is the direction of travel, separate from the visible arrow outline.
  const diagramPaths = {
    solar: ['M588 110 L584 196'],
    cloudReflect: ['M533 253 L389 416 L371 401 L338 221'],
    groundReflect: ['M460 589 L305.5 765 L146 228'],
    groundSun: ['M563 199 Q490 498 461 836'],
    skySun: ['M607 198 L652 468'],
    sensible: ['M678 845 Q692 838 677 831 T677 811 T677 790 T677 769 T677 748 T677 727 T677 706 T677 685 T677 666 L677 631'],
    latent: ['M800 851 L800 600'],
    surfaceIR: ['M1044 866 V669'],
    skyIR: ['M1044 669 V425'],
    window: [windowCenter(1)],
    skyEmit: ['M1244 439 L1244 216'],
    down: ['M1262 477 L1267 800']
  };

  // A filled silhouette plus open contour gives each fork a continuous outline:
  // no line is drawn across the joint between a feeder and its branches.
  const outlines = {
    solar: [
      // The top follows the sun's rim (r = 89, just inside its outline), so the
      // arrow leaves the sun directly instead of floating below it.
      'M562.8 103.4A89 89 0 0 0 613.2 106.9L626 199H541Z',
      'M541 199L562.2 105.8M613.5 109.4L626 199'
    ],
    groundSun: [
      'M541 198H587L530 470 489 769 505 770 461 839 424 762 441 762 458 604 462 575 525 265 530 242Z',
      'M541 198L530 242 M525 265L462 575 M458 604L441 762 424 762 461 839 505 770 489 769 530 470 587 198'
    ],
    cloudReflect: [
      'M530 242L392 412 377 405 347 252 361 249 336 220 327 256 337 254 362 413 393 432 408 422 525 265Z',
      'M530 242L392 412 377 405 347 252 361 249 336 220 327 256 337 254 362 413 393 432 408 422 525 265'
    ],
    groundReflect: [
      'M462 575L309 746 165 262 177 258 146 228 136 271 148 267 302 784 458 604Z',
      'M462 575L309 746 165 262 177 258 146 228 136 271 148 267 302 784 458 604'
    ],
    skySun: [
      'M587 198H626L660 421 675 417 656 473 613 432 628 428Z',
      'M626 198L660 421 675 417 656 473 613 432 628 428 587 198'
    ],
    skyEmit: ['M1228 444L1228 257 1216 257 1244 215 1272 257 1260 257 1260 444Z'],
    down: ['M1241 470H1283L1290 725 1310 725 1267 803 1223 726 1242 725Z']
  };
  const mapLabels = {
    reflected:[243,150,['지구의 반사']], emitted:[1282,75,['지구 복사','에너지']],
    solar:[737,165,['태양 복사','에너지']], cloudReflect:[261,263,['대기와','구름의 반사']],
    groundReflect:[330,593,['지표면의','반사']], groundSun:[561,680,['지표면의','흡수']],
    skySun:[757,397,['대기와','구름의 흡수']], sensible:[682,541,['대류와','전도']],
    latent:[802,546,['숨은열']], surfaceIR:[935,699,['지표면의','복사']],
    skyIR:[1034,377,['대기에 흡수']], window:[1059,261,['대기의 창']],
    skyEmit:[1352,282,['대기와','구름의 방출']], down:[1362,606,['대기의','재복사']]
  };

  function label(key) {
    const [x,y,lines] = mapLabels[key];
    let value = getValueForMap(key);
    if (key === 'emitted') value += ` (= ${getValue('skyEmit')} + ${getValue('window')})`;
    return `<text class="eb-annotation" text-anchor="middle" x="${x}" y="${y}">${lines.map((line,i)=>`<tspan x="${x}" dy="${i ? 36 : 0}">${line}</tspan>`).join('')}<tspan class="eb-quantity" x="${x}" dy="38">${value}</tspan></text>`;
  }

  function getValueForMap(key) {
    return context[key] ? sum(context[key].members) : getValue(key);
  }

  function radiationOutlines() {
    const scale = amountOf('window') / flux.window.amount;
    const base = 'M1016 669V868Q1044 864 1072 868';
    const top = 'M1016 669V479H999L1044 425 1089 479H1072';
    if (!scale) return { surfaceIR: [base + 'V668H1016Z', base + 'V669'], skyIR: [top + 'V669Z', top + 'V669'] };
    const { k, width, p0, p1, p2, p3 } = windowCurve(scale);
    const upper = [], lower = [];
    for (let i = 0; i <= 32; i++) {
      const t = i / 32, u = 1 - t;
      const c = [0, 1].map(j => u*u*u*p0[j] + 3*u*u*t*p1[j] + 3*u*t*t*p2[j] + t*t*t*p3[j]);
      const d = [0, 1].map(j => 3*u*u*(p1[j] - p0[j]) + 6*u*t*(p2[j] - p1[j]) + 3*t*t*(p3[j] - p2[j]));
      const length = Math.hypot(d[0], d[1]);
      const n = leftOf([d[0] / length, d[1] / length]);
      upper.push([c[0] + width / 2 * n[0], c[1] + width / 2 * n[1]]);
      lower.push([c[0] - width / 2 * n[0], c[1] - width / 2 * n[1]]);
    }
    upper[0] = windowFork;
    const nEnd = leftOf(windowEnd), half = 17.5 * k;
    const barbs = [1, -1].map(side => [p3[0] + side * half * nEnd[0], p3[1] + side * half * nEnd[1]]);
    // Run the lower edge back to the trunk edge (x = 1072). The trunk border stops
    // there; the fill reaches 1 unit into the trunk so no hairline shows.
    const back = (lower[0][0] - 1072) / windowStart[0];
    const meet = [1072, lower[0][1] - back * windowStart[1]];
    const outline = 'M' + [...upper, barbs[0], windowTip, barbs[1], ...lower.reverse(), meet].map(pt).join('L');
    return {
      surfaceIR: [base + 'V668H1016Z', base + 'V' + meet[1].toFixed(1)],
      skyIR: [top + 'V669Z', top + 'V' + windowFork[1]],
      window: [`${outline}L1071 ${meet[1].toFixed(1)}V${windowFork[1] + 1}Z`, outline]
    };
  }

  function arrow(key, radiation) {
    if (key === 'reflected' || key === 'emitted') {
      const bracket = key === 'reflected'
        ? 'M131 228Q131 209 147 209C184 208 229 214 240 199C248 214 302 205 339 203Q354 202 358 221'
        : 'M1134 220Q1136 200 1153 200C1198 198 1239 204 1248 183C1262 204 1305 199 1332 200Q1350 200 1349 219';
      return `<path class="eb-hit" d="${bracket}" stroke-width="26"/><path class="eb-bracket" d="${bracket}"/>`;
    }
    const center = key === 'window' ? windowCenter(amountOf(key) / flux.window.amount) : diagramPaths[key][0];
    const hit = `<path class="eb-hit" d="${center}" stroke-width="34"/>`;
    if (key === 'window' && !radiation.window) {
      return hit + `<path d="${center}" fill="none" stroke="#718691" stroke-width="4" stroke-dasharray="5 10"/>`;
    }
    if (key === 'sensible') return hit +
      `<path d="${center}" fill="none" stroke="#503326" stroke-width="12" stroke-linecap="round"/><path d="${center}" fill="none" stroke="#ff9d53" stroke-width="7.2" stroke-linecap="round"/><path d="M672 668L671 656 657 657 678 628 697 656 682 657 683 667" fill="url(#eb-heat)" stroke="#503326" stroke-width="3.2" stroke-linejoin="round"/>`;
    if (key === 'latent') {
      const segments = Array.from({length:7},(_,i)=>{
        const y=647+i*29.6;
        return `<rect x="790" y="${y}" width="19" height="22.5" rx=".9" fill="url(#eb-moist)" stroke="#25496e" stroke-width="2.5"/>`;
      }).join('');
      return hit + segments + '<path d="M790 642L790 632 776 633 799 599 822 632 809 632 809 642Z" fill="url(#eb-moist)" stroke="#25496e" stroke-width="3" stroke-linejoin="round"/>';
    }
    const [silhouette, contour] = radiation[key] || outlines[key];
    const shortwave = flux[key]?.kind === 'sun';
    const border = shortwave ? '#433b21' : '#553633';
    // Keep the red fill visible even at the narrowest nonzero window setting.
    const strokeWidth = key === 'window' ? Math.min(3.2, 1.6 * amountOf(key)) : 3.2;
    return hit +
      `<path d="${silhouette}" fill="url(#eb-${shortwave ? 'sunlight' : 'thermal'})"/><path d="${contour || silhouette}" fill="none" stroke="${border}" stroke-width="${strokeWidth}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }

  function landscape() {
    // Retain the illustrated coast, trees, water, island and soil from the reference.
    // Patches below the moving arrows contain only neighbouring unmarked terrain.
    const coast = 'M11 765Q34 751 56 741L69 742Q88 727 106 724Q128 743 151 749L198 766Q224 749 238 749L293 777 305 785 325 781 338 768 353 789 368 786 382 802 398 808 417 813Q674 817 886 815L1129 811 1362 813 1392 796 1406 801 1422 797 1448 807 1479 793 1497 797 1525 811V946H11Z';
    const clonePatches = [
      [418,809,94,33,-106,0], [657,812,44,38,-56,0],
      [786,809,31,49,-54,0], [1006,811,83,63,-97,0],
      [28,880,126,53,-179,0]
    ];
    return `<defs>
      <image id="eb-illustration" width="1536" height="946"/>
      <clipPath id="eb-coast-clip"><path d="${coast}"/></clipPath>
      <linearGradient id="eb-air-fill" x2="0" y2="1"><stop stop-color="#d0ecfd"/><stop offset="1" stop-color="#dff3fb"/></linearGradient>
      <radialGradient id="eb-sun-disk" cx=".42" cy=".4" r=".65"><stop stop-color="#fff096"/><stop offset="1" stop-color="#ffec7d"/></radialGradient>
      <linearGradient id="eb-sunlight" gradientUnits="userSpaceOnUse" x1="130" y1="0" x2="680" y2="0"><stop stop-color="#ffe975"/><stop offset=".54" stop-color="#fff18a"/><stop offset="1" stop-color="#ffeb73"/></linearGradient>
      <linearGradient id="eb-thermal" gradientUnits="userSpaceOnUse" x1="1000" y1="0" x2="1310" y2="0"><stop stop-color="#ff9685"/><stop offset=".5" stop-color="#ff897b"/><stop offset="1" stop-color="#ff9b8c"/></linearGradient>
      <linearGradient id="eb-heat"><stop stop-color="#ffbe58"/><stop offset="1" stop-color="#ff8e55"/></linearGradient>
      <linearGradient id="eb-moist"><stop stop-color="#acdbee"/><stop offset="1" stop-color="#6daee6"/></linearGradient>
      <path id="eb-smallcloud" d="M1 43Q2 28 21 28Q22 17 36 19Q46 2 65 9Q79-10 98 4Q113 3 117 18Q133 12 141 26Q157 23 159 38Q160 49 144 50Q135 62 120 56Q103 67 84 58Q66 66 51 57Q35 62 27 54Q11 56 10 50Q-1 51 1 43Z" fill="#fffefa" stroke="#454b4b" stroke-width="2.4"/>
      ${clonePatches.map(([x,y,w,h],i)=>`<clipPath id="eb-ground-patch-${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`).join('')}
    </defs>
    <rect width="1536" height="946" fill="#fffefa"/>
    <path d="M11 361Q249 284 742 298Q1232 295 1525 370L1525 569Q782 433 11 570Z" fill="url(#eb-air-fill)"/>
    <path d="M11 361Q249 284 742 298Q1232 295 1525 370" fill="none" stroke="#3883b6" stroke-width="2.8"/>
    <path d="M11 570Q782 433 1525 569" fill="none" stroke="#95cee8" stroke-width="2"/>
    <g stroke-linecap="round">${Array.from({length:36},(_,i)=>`<path d="M594 -82v-${i%3===0?37:i%3===1?19:28}" transform="rotate(${i*10} 594 20)" fill="none" stroke="#ecc130" stroke-width="${i%3===0?3.6:2.2}"/>`).join('')}<circle cx="594" cy="20" r="91.5" fill="url(#eb-sun-disk)" stroke="#54482f" stroke-width="2.8"/></g>
    <g clip-path="url(#eb-coast-clip)"><use href="#eb-illustration"/>${clonePatches.map((a,i)=>`<g clip-path="url(#eb-ground-patch-${i})"><use href="#eb-illustration" transform="translate(${a[4]} ${a[5]})"/></g>`).join('')}</g>
    <use href="#eb-smallcloud" transform="translate(819 356) scale(.83 .98)"/>
    <use href="#eb-smallcloud" transform="translate(968 469) scale(.9 .91)"/>
    <g class="eb-region"><text x="32" y="102">우주</text><text x="41" y="463">대기</text><text x="40" y="919">지표면</text></g>`;
  }

  function draw() {
    const keys = ['cloudReflect','groundReflect','groundSun','skySun','solar','sensible','latent','surfaceIR','skyIR','window','skyEmit','down','reflected','emitted'];
    const radiation = radiationOutlines();
    const shapes = keys.map(key=>`<g class="eb-flow" data-eb-flow="${key}" tabindex="0" role="button" aria-label="${flowName(key)} ${getValueForMap(key)}, 경로 선택">${arrow(key, radiation)}</g>`).join('');
    const labels = keys.map(key=>`<g class="eb-label" data-eb-flow="${key}" aria-hidden="true">${label(key)}</g>`).join('');
    if (!svg.firstElementChild) {
      svg.setAttribute('viewBox','0 0 1536 946');
      svg.innerHTML = landscape() + '<g class="eb-halo" aria-hidden="true"></g><g class="eb-arrows"></g>' +
        '<g pointer-events="none"><use href="#eb-smallcloud" transform="translate(228 378) scale(1.45 1.57)"/><use href="#eb-smallcloud" transform="translate(1123 397) scale(2.02 1.86)"/></g><g class="eb-labels"></g>';
      svg.querySelector('#eb-illustration').setAttribute('href',document.querySelector('.reference-dialog img').getAttribute('src'));
    }
    svg.querySelector('.eb-arrows').innerHTML = shapes;
    svg.querySelector('.eb-labels').innerHTML = labels;
    highlight();
  }

  function highlight() {
    const b = boundaries[boundary];
    let branches = context[selected]?.members || [];
    if (selected === 'solar') branches = ['cloudReflect','groundReflect','skySun','groundSun'];
    const activeKeys = selected ? [selected,...branches] : null;
    for (const node of root.querySelectorAll('[data-eb-flow]')) {
      const key = node.dataset.ebFlow;
      const direct = selected === key;
      if (node.matches('button,[role=button]')) node.setAttribute('aria-pressed',String(direct));
      const boundaryKeys = context[key]?.members || [key];
      const inside = boundary === 'earth' || boundaryKeys.some(k => b.incoming.includes(k) || b.outgoing.includes(k));
      node.classList.toggle('eb-faded', activeKeys ? !activeKeys.includes(key) : !inside);
      node.classList.toggle('eb-selected', direct);
    }
    // The selection glow is drawn from a copy placed under every arrow, so it
    // never paints a dark line across a fork onto the neighbouring arrows.
    const source = selected && svg.querySelector('.eb-flow[data-eb-flow="' + selected + '"]');
    svg.querySelector('.eb-halo').replaceChildren(...(source ? Array.from(source.querySelectorAll('path:not(.eb-hit),rect'), part => part.cloneNode()) : []));
  }

  function setZoom(enlarged) {
    view.classList.toggle('eb-enlarged',enlarged);
    zoom.setAttribute('aria-pressed',String(enlarged));
    zoom.textContent = enlarged ? '전체에 맞추기' : '그림 확대';
    $('.eb-maphelp').textContent = enlarged ? '그림을 움직여 화살표를 선택하세요.' : '화살표나 숫자를 눌러 이동 경로를 살펴보세요.';
    if (!enlarged) view.scrollTo(0, 0);
  }

  function traceSelection() {
    svg.querySelector('[data-eb-pulse]')?.remove();
    const route = selected === 'window' ? [windowCenter(amountOf('window') / flux.window.amount)] : diagramPaths[selected];
    if (!route || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const group = svg.querySelector('.eb-flow[data-eb-flow="'+selected+'"]');
    const ns = 'http://www.w3.org/2000/svg';
    const dot = document.createElementNS(ns,'circle');
    dot.setAttribute('data-eb-pulse','');
    dot.setAttribute('r','4.5');
    dot.setAttribute('fill','#fffef6');
    dot.setAttribute('stroke','#415760');
    dot.setAttribute('stroke-width','1.5');
    dot.setAttribute('pointer-events','none');
    dot.setAttribute('aria-hidden','true');
    const motion = document.createElementNS(ns,'animateMotion');
    if (typeof motion.beginElement !== 'function') return;
    motion.setAttribute('path',route[0]);
    motion.setAttribute('begin','indefinite');
    motion.setAttribute('dur','1.05s');
    motion.setAttribute('repeatCount','2');
    motion.addEventListener('endEvent',() => dot.remove(),{once:true});
    dot.append(motion);
    group.append(dot);
    motion.beginElement();
  }

  function renderLedger() {
    const b = boundaries[boundary];
    const space = boundary === 'earth';
    const hidden = key => challenge && !solved && b[key].includes(b.question);
    const total = key => hidden(key) ? '?' : sum(b[key]);
    const columns = ['incoming','outgoing'].map(direction => {
      const keys = b[direction];
      const title = space ? (direction === 'incoming' ? '들어옴' : '나감') : (direction === 'incoming' ? '흡수' : '방출');
      const items = keys.map(key => `<button type="button" class="eb-flux" style="--key:${colors[flux[key].kind]}" data-eb-flow="${key}" aria-pressed="${selected === key}"><span class="eb-lab">${flux[key].label}</span><span class="eb-num">${getValue(key)}</span></button>`).join('');
      const calculation = keys.length > 1 ? `<p class="eb-equation">${keys.map(getValue).join(' + ')} = ${total(direction)}</p>` : '';
      return `<section class="eb-column"><h3>${title} <span class="eb-total">${total(direction)}</span></h3><div class="eb-list">${items}</div>${calculation}</section>`;
    }).join('');
    const [inWord, outWord] = space ? ['들어옴', '나감'] : ['흡수', '방출'];
    const verdict = space ? `${inWord} ${total('incoming')} = ${outWord} ${hidden('outgoing') ? '?' : '30 + 70'}` : `${inWord} ${total('incoming')} = ${outWord} ${total('outgoing')}`;
    const place = space ? '우주에서 본 지구 전체' : b.name;
    $('.eb-budget').innerHTML = columns + `<p class="eb-verdict"><small>${place} · 에너지 평형</small>${verdict}</p>`;
  }

  function detail() {
    const b = boundaries[boundary];
    const item = context[selected] || flux[selected];
    picker.value = selected || '';
    const value = selected && (context[selected] ? sum(context[selected].members) : getValue(selected));
    const route = $('.eb-route');
    const note = $('.eb-detail');
    route.textContent = item ? directions[selected] + ' · ' + value : '';
    note.textContent = item ? item.info : '';
    if (selected === 'surfaceIR') note.textContent = '지표 복사 104 = 대기에 흡수되는 양 ' + getValue('skyIR') + ' + 우주로 직접 나가는 양 ' + getValue('window');
    if (selected === 'emitted') note.textContent = '지표에서 직접 나가는 ' + getValue('window') + '와 대기·구름이 방출하는 ' + getValue('skyEmit') + '을 합친 양입니다.';
    if (selected === 'solar') note.textContent = '반사 30(25 + 5), 대기·구름의 흡수 25, 지표면의 흡수 45를 합하면 100입니다.';
  }

  function centerFlow(key) {
    if (!key || !view.classList.contains('eb-enlarged')) return;
    const target = svg.querySelector('.eb-label[data-eb-flow="'+key+'"]');
    const rect = target.getBoundingClientRect();
    const frame = view.getBoundingClientRect();
    view.scrollLeft += rect.left + rect.width / 2 - frame.left - view.clientWidth / 2;
    view.scrollTop += rect.top + rect.height / 2 - frame.top - view.clientHeight / 2;
  }
  function currentTarget() {
    return selected || (challenge ? boundaries[boundary].question : null);
  }
  // The chosen arrow (or every arrow of a grouped total) blinks three times.
  function flash() {
    for (const node of svg.querySelectorAll('.eb-flow.eb-flash')) node.classList.remove('eb-flash');
    if (!selected) return;
    const keys = context[selected] && !svg.querySelector('.eb-flow[data-eb-flow="' + selected + '"] path:not(.eb-hit):not(.eb-bracket)')
      ? [selected, ...context[selected].members] : [selected];
    for (const key of keys) {
      const node = svg.querySelector('.eb-flow[data-eb-flow="' + key + '"]');
      if (!node) continue;
      void node.getBoundingClientRect();
      node.classList.add('eb-flash');
      node.addEventListener('animationend', () => node.classList.remove('eb-flash'), { once: true });
    }
  }
  function selectFlow(key, fromMenu) {
    selected = key || null;
    const enlarge = narrowView.matches && selected && !view.classList.contains('eb-enlarged');
    if (enlarge) setZoom(true);
    if (fromMenu && !selected && narrowView.matches) setZoom(false);
    detail(); highlight(); traceSelection(); flash();
    if (fromMenu || enlarge) centerFlow(currentTarget());
  }
  picker.addEventListener('change', () => selectFlow(picker.value,true));

  dialog.addEventListener('close', () => {
    dialog.before(toolbar,stage);
    if (root.getClientRects().length) {
      centerFlow(currentTarget());
      $('.eb-focus').focus({preventScroll:true});
    }
  });

  function render() {
    stage.dataset.mode = challenge ? 'quiz' : 'explore';
    for (const button of root.querySelectorAll('[data-eb-boundary]')) button.setAttribute('aria-pressed', String(button.dataset.ebBoundary === boundary));
    const mode = $('.eb-mode');
    mode.textContent = challenge ? '탐색으로 돌아가기' : '빈칸 도전';
    mode.setAttribute('aria-pressed', String(challenge));
    const b = boundaries[boundary];
    $('.eb-notes').innerHTML = challenge ? `<form class="eb-form">
      <label for="eb-answer">${b.name}의 열수지가 평형일 때, ‘${flux[b.question].label}’의 양은 얼마일까요?</label>
      <div class="eb-fieldrow"><input id="eb-answer" inputmode="decimal" type="number" step="any" required autocomplete="off"><button type="submit" class="eb-check">확인</button></div>
      <p class="eb-feedback" role="status"></p></form>` : b.insight;
    renderLedger();
    detail();
    draw();
    const target = currentTarget();
    if (narrowView.matches) setZoom(Boolean(target));
    centerFlow(target);
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('button, [data-eb-flow]');
    if (!button || !root.contains(button)) return;
    if (button.hasAttribute('data-eb-boundary')) {
      if (boundary === button.dataset.ebBoundary) return;
      boundary = button.dataset.ebBoundary;
      solved = false; selected = null; render();
    } else if (button.classList.contains('eb-mode')) {
      challenge = !challenge; solved = false; selected = null; render();
      if (challenge) $('#eb-answer').focus({preventScroll:true});
    } else if (button.classList.contains('eb-focus')) {
      dialog.append(toolbar,stage);
      dialog.showModal();
      centerFlow(currentTarget());
    } else if (button === zoom) {
      setZoom(!view.classList.contains('eb-enlarged'));
      centerFlow(currentTarget());
    } else if (button.hasAttribute('data-eb-flow')) {
      selectFlow(selected === button.dataset.ebFlow ? null : button.dataset.ebFlow, button.tagName === 'BUTTON');
    }
  });
  root.addEventListener('submit', event => {
    if (!event.target.matches('.eb-form')) return;
    event.preventDefault();
    const b = boundaries[boundary], amount = flux[b.question].amount;
    if ($('#eb-answer').valueAsNumber === amount) {
      solved = true;
      $('.eb-feedback').textContent = `맞았어요. ${b.insight}`;
      const input = $('#eb-answer');
      input.readOnly = true;
      $('.eb-check').disabled = true;
      renderLedger(); detail(); draw();
    } else {
      $('.eb-feedback').textContent = '들어오는 양과 나가는 양의 합이 같아야 해요. 빈칸이 있는 쪽의 합계에서 나머지 항목을 빼 보세요.';
    }
  });

  svg.addEventListener('keydown',event => {
    const target = event.target.closest('[role=button]');
    if (!target || !['Enter',' '].includes(event.key)) return;
    event.preventDefault();
    target.dispatchEvent(new MouseEvent('click',{bubbles:true}));
  });
  const narrowView = window.matchMedia('(max-width:760px)');
  setZoom(false);
  narrowView.addEventListener('change',() => setZoom(false));
  document.addEventListener('chapterchange', event => {
    if (event.detail.id === 'budget') centerFlow(currentTarget());
  });
  render();
})();
