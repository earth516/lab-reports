(() => {
  'use strict';
  const host = document.getElementById('experiment');
  if (!host) return;

  const startTemperature = 20;
  const plateauTime = 12;
  const endTime = 20;
  let elapsed = 0;
  let enriched = true;
  let playing = false;
  let previousFrame = 0;
  let frameId = 0;

  const styles = `
    #experiment .ghx {color:var(--ink,#f5f6f7);font-family:inherit}
    .ghx * {box-sizing:border-box}
    .ghx .x-grid {display:grid;grid-template-columns:minmax(0,.93fr) minmax(0,1.07fr);gap:16px;align-items:stretch}
    .ghx .x-card {min-width:0;container-type:inline-size;border:1px solid var(--line,#3d424c);border-radius:17px;background:var(--panel,#19242d);overflow:hidden}
    .ghx .x-card-head {display:flex;align-items:center;justify-content:space-between;gap:10px;padding:17px 19px 8px}
    .ghx h3 {margin:0;font-size:1.06rem;font-weight:700;color:var(--ink,#f5f6f7)}
    .ghx .x-lamp-state {white-space:nowrap;color:#c0c5d0;font-size:.78rem;display:inline-flex;align-items:center;gap:6px}
    .ghx .x-lamp-state::before {content:"";width:8px;height:8px;border-radius:50%;background:#74818d}
    .ghx .x-lamp-state.on::before {background:#ffc463;box-shadow:0 0 9px #ffc46390}
    .ghx .x-scene,.ghx .x-plot {display:block;width:100%;height:auto;font-family:inherit}
    .ghx [data-temp] {font-variant-numeric:tabular-nums}
    .ghx .x-scene {background:linear-gradient(180deg,#1f2c37,#161f26);border-block:1px solid #3d424b}
    .ghx .x-light {opacity:.06;transition:opacity .25s}
    .ghx .x-light.on {opacity:1}
    .ghx .x-settings {margin:0;padding:14px 18px 15px;display:flex;align-items:center;flex-wrap:wrap;gap:9px 15px}
    .ghx .x-settings>span,.ghx .x-time-label {font-size:.86rem;font-weight:650}
    .ghx .x-switch {display:inline-flex;padding:3px;background:#131b22;border:1px solid #3a3f48;border-radius:9px;gap:2px}
    .ghx button {font:inherit;cursor:pointer}
    .ghx .x-switch button {background:transparent;color:#b8beca;border:0;border-radius:6px;padding:7px 10px;font-size:.84rem}
    .ghx .x-switch button[aria-pressed="true"] {background:#434954;color:#fff}
    .ghx .x-legend {display:flex;gap:13px;align-items:center;padding:2px 19px 4px;flex-wrap:wrap;color:#d4d7de;font-size:.8rem}
    .ghx .x-legend span {display:flex;align-items:center;gap:5px}
    .ghx .x-legend i {display:inline-block;width:20px;border-top:3px solid #ff9d83}
    .ghx .x-legend .xa {border-top:3px dashed #67d8d1}
    .ghx .x-plot {background:#18222a}
    .ghx .x-read {margin:0;padding:13px 19px;color:#d1d5dd;font-size:.89rem;line-height:1.6}
    .ghx .x-controls {margin-top:15px;padding:15px 17px;border:1px solid var(--line,#3d424c);border-radius:14px;background:var(--panel,#19242d);display:grid;grid-template-columns:auto 1fr;gap:13px 23px;align-items:center}
    .ghx .x-buttons {display:flex;gap:7px;flex-wrap:wrap}
    .ghx .x-action {border:1px solid #5b6372;border-radius:8px;color:#ebedf0;background:#212e3a;padding:9px 15px;font-size:.88rem;font-weight:650}
    .ghx .x-action.primary {background:#f5c579;border-color:#f5c579;color:#201c17}
    .ghx .x-time {display:grid;grid-template-columns:auto 1fr auto;gap:11px;align-items:center;font-size:.85rem}
    .ghx .x-time input {min-width:0;width:100%;accent-color:#f5c579;cursor:pointer}
    .ghx .x-time output {min-width:45px;text-align:right;color:#f4d9ac;font-variant-numeric:tabular-nums}
    .ghx button:focus-visible,.ghx input:focus-visible {outline:3px solid #8de3e1;outline-offset:3px}
    .ghx .x-note {color:var(--muted,#b2b8c5);font-size:.81rem;line-height:1.65;margin:11px 2px 0}
    @media(max-width:800px){.ghx .x-grid{grid-template-columns:1fr 1fr;gap:10px}.ghx .x-card-head{padding:13px 12px 8px}.ghx .x-settings,.ghx .x-legend,.ghx .x-read{padding-inline:12px}}
    @media(max-width:680px){.ghx .x-grid{grid-template-columns:1fr}.ghx .x-controls{grid-template-columns:1fr}.ghx .x-card-head{padding:14px 15px 9px}.ghx .x-time{grid-template-columns:auto 1fr 50px}.ghx .x-plot{max-height:280px}.ghx .x-scene{max-height:290px}.ghx .x-read,.ghx .x-settings{padding-inline:15px}}
    @container(max-width:450px){
      .x-plot text,.x-scene text{font-size:16px}
      .x-scene [data-temp]{font-size:15px}
    }
    @container(max-width:360px){
      .x-plot text,.x-scene text{font-size:18px}
      .x-scene [data-temp]{font-size:17px}
    }
    @container(max-width:300px){
      .x-plot text,.x-scene text{font-size:20px}
      .x-scene [data-temp]{font-size:19px}
    }
    @media(prefers-reduced-motion:reduce){.ghx .x-light{transition:none}}
  `;

  function apparatusUnit(id, offset, color) {
    const bottle = 'M-12 119 L12 119 L12 129 Q12 136 22 146 Q30 153 30 166 L30 220 Q30 227 23 229 Q17 232 12 227 Q7 234 0 228 Q-7 234 -12 227 Q-17 232 -23 229 Q-30 227 -30 220 L-30 166 Q-30 153 -22 146 Q-12 136 -12 129 Z';
    return `<g transform="translate(${offset} 0)">
      <path d="M-64 233 V50 Q-64 34 -50 34 H-8 Q0 34 0 44" fill="none" stroke="#758c9c" stroke-width="5"/>
      <path d="M-64 228 V51 Q-64 37 -50 37 H-11" fill="none" stroke="#a9bfca" stroke-width="1.4"/>
      <path d="M-15 229 H-74 V235 H-12" fill="#536879"/>
      <path class="x-light" d="M-26 78 L-59 227 H58 L26 78 Z" fill="url(#x-lamp-beam)"/>
      <ellipse class="x-light" cx="0" cy="227" rx="59" ry="5" fill="#f6ca72" opacity=".3"/>
      <rect x="-7" y="40" width="14" height="12" rx="4" fill="#7899aa"/>
      <path d="M-33 76 L-23 58 Q-19 49 -9 49 H9 Q19 49 23 58 L33 76 Z" fill="url(#x-lamp-metal)" stroke="#a2b9c5" stroke-width="1.3"/>
      <rect x="-33" y="75" width="66" height="5" rx="2.5" fill="#c1cbd0"/>
      <rect class="x-light" x="-29" y="77" width="58" height="3" rx="1.5" fill="#ffdd98"/>
      <path d="${bottle}" fill="url(#x-glass)" stroke="#abc7d5" stroke-width="2"/>
      <path d="M-25 160 Q-20 143 -14 138 M-25 166 V208" stroke="#d7f4fa" stroke-width="2.7" stroke-linecap="round" opacity=".65" fill="none"/>
      <path d="M-28 202 Q0 206 28 202 M-28 209 Q0 213 28 209" stroke="#9db9c5" stroke-width="1" opacity=".5" fill="none"/>
      <rect x="-14" y="116" width="28" height="10" rx="3" fill="#576e80" stroke="#aabac3"/>
      <path d="M0 117 C0 94 40 96 43 125 L48 209" fill="none" stroke="#94aab8" stroke-width="2"/>
      <rect x="-1.6" y="114" width="3.2" height="44" rx="1.6" fill="#ccd6d9"/>
      <circle cx="0" cy="162" r="3.5" fill="#dfe8e9"/>
      <circle cx="0" cy="185" r="11" fill="#183545" stroke="${color}"/>
      <text x="0" y="190" text-anchor="middle" fill="${color}" font-size="14" font-weight="700">${id}</text>
      <g transform="translate(33 203)"><path d="M0 8 L5 0 H56 L61 6 V30 H0 Z" fill="#233a48" stroke="#8397a3"/>
      <rect x="4" y="4" width="53" height="21" rx="2" fill="#111f25"/>
      <text data-temp="${id}" x="30.5" y="20" text-anchor="middle" fill="${color}" font-size="13">20.0°</text></g>
      <text x="0" y="257" fill="${color}" text-anchor="middle" font-size="15" font-weight="700">${id} · <tspan data-gas="${id}">${id === 'A' ? '공기' : 'CO₂ 풍부'}</tspan></text>
    </g>`;
  }

  const chart = {left:48, right:431, top:35, bottom:187};
  const graphX = t => chart.left + (chart.right - chart.left) * t / endTime;
  const graphY = temp => chart.bottom - (chart.bottom - chart.top) * (temp - 19) / 11;
  function chartGrid() {
    const parts = [];
    for (const value of [20,22,24,26,28,30]) {
      const y = graphY(value);
      parts.push(`<path d="M48 ${y} H431" stroke="#354856" stroke-dasharray="2 4"/>
        <text x="39" y="${y + 4}" text-anchor="end">${value}</text>`);
    }
    for (const t of [0,4,8,12,16,20]) {
      parts.push(`<text x="${graphX(t)}" y="205" text-anchor="middle">${t}</text>`);
    }
    return parts.join('');
  }

  host.innerHTML = `<style>${styles}</style><div class="ghx">
    <div class="x-grid">
      <section class="x-card">
        <div class="x-card-head"><h3>두 페트병의 온도</h3><span class="x-lamp-state">가열 전</span></div>
        <svg class="x-scene" viewBox="0 0 420 270" role="img" aria-label="같은 높이의 적외선 조명과 온도 탐침을 갖춘 두 페트병">
          <defs>
            <linearGradient id="x-glass"><stop stop-color="#6898ac" stop-opacity=".48"/><stop offset=".25" stop-color="#d4eaf0" stop-opacity=".26"/><stop offset=".5" stop-color="#a0c6ce" stop-opacity=".1"/><stop offset="1" stop-color="#6f9bab" stop-opacity=".47"/></linearGradient>
            <linearGradient id="x-lamp-metal" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#a6b6bb"/><stop offset=".42" stop-color="#718a90"/><stop offset="1" stop-color="#405e6b"/></linearGradient>
            <linearGradient id="x-lamp-beam" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#ffdd86" stop-opacity=".56"/><stop offset=".5" stop-color="#ffd472" stop-opacity=".2"/><stop offset="1" stop-color="#ffd472" stop-opacity=".05"/></linearGradient>
          </defs>
          <path d="M12 235 H408" stroke="#59707b" stroke-width="2"/>
          <text x="210" y="18" fill="#becdd7" text-anchor="middle" font-size="12">적외선 조명</text>
          <path d="M158 17 H119 L105 35 M262 17 H300 L310 35" fill="none" stroke="#67808e" stroke-width="1"/>
          ${apparatusUnit('A',104,'#70ded4')}${apparatusUnit('B',310,'#ffa68e')}
        </svg>
        <div class="x-settings"><span id="x-gas-label">페트병 B의 기체</span>
        <div class="x-switch" role="group" aria-labelledby="x-gas-label">
          <button type="button" data-rich="true" aria-pressed="true">CO₂가 풍부한 공기</button>
          <button type="button" data-rich="false" aria-pressed="false">일반 공기</button>
        </div></div>
      </section>
      <section class="x-card">
        <div class="x-card-head"><h3>시간에 따른 온도 변화</h3></div>
        <div class="x-legend"><span><i class="xa"></i>A <b data-value="A">20.0 °C</b></span><span><i></i>B <b data-value="B">20.0 °C</b></span></div>
        <svg class="x-plot" viewBox="0 0 454 235" role="img" aria-label="시간에 따른 A와 B의 모형 온도 그래프">
          <g fill="#bbcad5" font-size="12">
            <rect x="${graphX(plateauTime)}" y="29" width="${chart.right - graphX(plateauTime)}" height="158" fill="#213342"/>
            <text x="12" y="18">온도 (°C)</text><text x="431" y="227" text-anchor="end">시간 (분)</text>
            <text x="197" y="18" text-anchor="middle">ㄱ · 온도 상승</text><text x="354" y="18" text-anchor="middle">ㄴ · 온도 일정</text>
            ${chartGrid()}
          </g>
          <path d="M48 29 V187 H431" fill="none" stroke="#718491" stroke-width="1.2"/>
          <path d="M${graphX(plateauTime)} 28 V187" stroke="#8296a3" stroke-dasharray="4 5"/>
          <g fill="none" stroke-linejoin="round" stroke-linecap="round">
            <path data-line="B" stroke="#ff9d83" stroke-width="3.4"/><path data-line="A" stroke="#67d8d1" stroke-width="3" stroke-dasharray="6 5"/>
          </g><circle data-dot="B" r="4.4" fill="#ff9d83"/><circle data-dot="A" r="3.1" fill="#67d8d1"/>
        </svg>
        <p class="x-read"></p>
      </section>
    </div>
    <div class="x-controls">
      <div class="x-buttons"><button class="x-action primary" type="button" data-play>가열 시작</button><button class="x-action" type="button" data-reset>초기화</button></div>
      <label class="x-time"><span class="x-time-label">실험 시간</span><input type="range" min="0" max="20" step="0.1" value="0" aria-label="실험 시간, 분"><output>0.0분</output></label>
    </div>
    <p class="x-note">두 병의 크기, 초기 온도, 조명 세기와 거리는 같습니다. 그래프의 시간과 온도는 기체 조성을 비교하기 위한 예시 모형값입니다. 실제 병의 온도 차는 대류와 수분 등에도 영향을 받습니다.</p>
  </div>`;

  const ui = host.querySelector('.ghx');
  const playButton = ui.querySelector('[data-play]');
  const timeInput = ui.querySelector('input[type="range"]');
  const timeOutput = ui.querySelector('output');
  const readout = ui.querySelector('.x-read');
  const lampStatus = ui.querySelector('.x-lamp-state');
  const lights = ui.querySelectorAll('.x-light');
  const gasButtons = ui.querySelectorAll('[data-rich]');
  const series = ['A','B'].map(id => ({
    id, path:ui.querySelector(`[data-line="${id}"]`), dot:ui.querySelector(`[data-dot="${id}"]`),
    meter:ui.querySelector(`[data-temp="${id}"]`), value:ui.querySelector(`[data-value="${id}"]`)
  }));

  function temperature(t, id) {
    const rise = id === 'B' && enriched ? 9 : 6;
    const fraction = Math.min(1, t / plateauTime);
    return startTemperature + rise * (1 - (1 - fraction) ** 3);
  }

  function draw() {
    for (const s of series) {
      const path = [];
      const steps = Math.max(1, Math.ceil(elapsed * 4));
      for (let i = 0; i <= steps; i++) {
        const t = elapsed * i / steps;
        path.push(`${i === 0 ? 'M' : 'L'}${graphX(t).toFixed(2)},${graphY(temperature(t,s.id)).toFixed(2)}`);
      }
      const temp = temperature(elapsed, s.id);
      s.path.setAttribute('d',path.join(' '));
      s.dot.setAttribute('cx',graphX(elapsed));
      s.dot.setAttribute('cy',graphY(temp));
      s.meter.textContent = temp.toFixed(1) + '°';
      s.value.textContent = temp.toFixed(1) + ' °C';
    }
    timeInput.value = elapsed.toFixed(1);
    timeInput.setAttribute('aria-valuetext',elapsed.toFixed(1) + '분');
    timeOutput.textContent = elapsed.toFixed(1) + '분';
    playButton.textContent = playing ? '일시정지' : elapsed >= endTime ? '다시 가열' : elapsed > 0 ? '계속 가열' : '가열 시작';
    const illuminated = elapsed > 0 || playing;
    lights.forEach(light => light.classList.toggle('on',illuminated));
    lampStatus.classList.toggle('on',illuminated);
    lampStatus.textContent = playing ? '가열 중' : elapsed >= endTime ? '실험 종료' : elapsed > 0 ? '정지 화면' : '가열 전';
    if (elapsed === 0) readout.textContent = '두 온도계는 모두 20.0 °C입니다. 조명을 켜면 어느 병의 온도가 더 높아질까요?';
    else if (!enriched) readout.textContent = '두 병 모두 일반 공기이므로 이 모형에서는 온도 곡선이 겹칩니다.';
    else if (elapsed < plateauTime) readout.textContent = 'ㄱ 구간에서는 두 병 모두 얻는 에너지가 주변으로 잃는 에너지보다 커서 온도가 올라갑니다.';
    else readout.textContent = 'ㄴ 구간에서는 각 병이 얻는 에너지와 잃는 에너지가 같아집니다. 이 모형에서 B는 A보다 높은 온도에서 평형에 도달합니다.';
  }

  function pause() {
    playing = false;
    cancelAnimationFrame(frameId);
    previousFrame = 0;
  }
  function resetRun() {
    pause();
    elapsed = 0;
    draw();
  }
  function tick(stamp) {
    if (!playing) return;
    if (previousFrame) elapsed = Math.min(endTime, elapsed + (stamp - previousFrame) / 1000);
    previousFrame = stamp;
    if (elapsed >= endTime) pause();
    draw();
    if (playing) frameId = requestAnimationFrame(tick);
  }

  playButton.addEventListener('click',() => {
    if (playing) pause();
    else {
      if (elapsed >= endTime) elapsed = 0;
      playing = true;
      previousFrame = 0;
      frameId = requestAnimationFrame(tick);
    }
    draw();
  });
  ui.querySelector('[data-reset]').addEventListener('click',resetRun);
  gasButtons.forEach(button => button.addEventListener('click',() => {
    const useRich = button.dataset.rich === 'true';
    if (enriched === useRich) return;
    enriched = useRich;
    gasButtons.forEach(b => b.setAttribute('aria-pressed',String(b === button)));
    ui.querySelector('[data-gas="B"]').textContent = enriched ? 'CO₂ 풍부' : '공기';
    resetRun();
  }));
  timeInput.addEventListener('input',() => {
    pause();
    elapsed = Number(timeInput.value);
    draw();
  });
  function pauseIfRunning() {
    if (playing) { pause(); draw(); }
  }
  document.addEventListener('visibilitychange',() => { if (document.hidden) pauseIfRunning(); });
  document.addEventListener('chapterchange',event => {
    if (event.detail?.id !== 'experiment') pauseIfRunning();
  });
  draw();
})();
