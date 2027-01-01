/* ===== Cine Charades — Winter + New Year 2027 Inner-Page Seasonal Engine ===== */
(function () {
  let rootEl = null;
  let running = false;
  let rafId = null;
  let shellTimerId = null;
  let frostDataUrl = null;
  let cardIceDataUrl = null;

  function buildFrostCornerUrl() {
    if (frostDataUrl) return frostDataUrl;
    const c = document.createElement('canvas');
    c.width = 270; c.height = 270;
    const ctx = c.getContext('2d');
    for (let i = 0; i < 42; i++) {
      const dist = Math.random() * 145, ang = Math.random() * (Math.PI / 2);
      const x = Math.cos(ang) * dist * 0.85, y = Math.sin(ang) * dist * 0.85;
      const r = 16 + Math.random() * 34;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      const a = Math.max(0.02, 0.16 * (1 - dist / 160));
      g.addColorStop(0, `rgba(225, 244, 255, ${a})`);
      g.addColorStop(1, 'rgba(200, 235, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    function drawFern(x, y, angle, len, depth, alpha) {
      if (depth <= 0 || len < 3) return;
      const curve = (Math.random() - 0.5) * 0.35;
      const nx = x + Math.cos(angle + curve) * len, ny = y + Math.sin(angle + curve) * len;
      ctx.strokeStyle = `rgba(228, 246, 255, ${alpha})`;
      ctx.lineWidth = Math.max(0.45, depth * 0.32);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo((x + nx) / 2 + (Math.random() - 0.5) * 4, (y + ny) / 2 + (Math.random() - 0.5) * 4, nx, ny);
      ctx.stroke();
      drawFern(nx, ny, angle + 0.42 + (Math.random() - 0.5) * 0.15, len * 0.68, depth - 1, alpha * 0.82);
      drawFern(nx, ny, angle - 0.42 + (Math.random() - 0.5) * 0.15, len * 0.68, depth - 1, alpha * 0.82);
      if (depth > 2) drawFern(nx, ny, angle + (Math.random() - 0.5) * 0.18, len * 0.78, depth - 1, alpha * 0.9);
    }
    for (let k = 0; k < 12; k++) {
      drawFern(Math.random() * 10, Math.random() * 10, (k / 11) * (Math.PI / 2), 18 + Math.random() * 16, 4, 0.34);
    }
    for (let s = 0; s < 55; s++) {
      const d = Math.random() * 155, a = Math.random() * (Math.PI / 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${0.25 + Math.random() * 0.55})`;
      ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, 0.6 + Math.random() * 1.1, 0, Math.PI * 2); ctx.fill();
    }
    frostDataUrl = c.toDataURL();
    return frostDataUrl;
  }

  function buildFrozenCardUrl() {
    if (cardIceDataUrl) return cardIceDataUrl;
    const tc = document.createElement('canvas');
    tc.width = 720; tc.height = 260;
    const tctx = tc.getContext('2d');
    const tw = tc.width, th = tc.height;

    for (let i = 0; i < 165; i++) {
      const x = Math.random() * tw, y = Math.random() * th;
      const r = 26 + Math.random() * 78;
      const g = tctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(220, 245, 255, 0.22)');
      g.addColorStop(0.55, 'rgba(185, 228, 255, 0.09)');
      g.addColorStop(1, 'rgba(185, 230, 255, 0)');
      tctx.fillStyle = g;
      tctx.beginPath(); tctx.arc(x, y, r, 0, Math.PI * 2); tctx.fill();
    }
    function drawCardVein(x, y, angle, len, depth, alpha) {
      if (depth <= 0 || len < 4) return;
      const nx = x + Math.cos(angle) * len, ny = y + Math.sin(angle) * len;
      tctx.strokeStyle = `rgba(232, 247, 255, ${alpha})`;
      tctx.lineWidth = Math.max(0.55, depth * 0.38);
      tctx.lineCap = 'round';
      tctx.beginPath(); tctx.moveTo(x, y); tctx.lineTo(nx, ny); tctx.stroke();
      drawCardVein(nx, ny, angle + 0.38 + (Math.random() - 0.5) * 0.2, len * 0.72, depth - 1, alpha * 0.82);
      drawCardVein(nx, ny, angle - 0.38 + (Math.random() - 0.5) * 0.2, len * 0.72, depth - 1, alpha * 0.82);
    }
    for (let e = 0; e < 42; e++) {
      const fromTop = e % 2 === 0;
      drawCardVein(Math.random() * tw, fromTop ? 0 : th, fromTop ? Math.PI / 2 + (Math.random() - 0.5) * 1.0 : -Math.PI / 2 + (Math.random() - 0.5) * 1.0, 30 + Math.random() * 26, 4, 0.38);
    }
    function drawIceCrack(x, y, angle, len, depth) {
      if (depth <= 0 || len < 6) return;
      const segs = 3;
      let cx = x, cy = y;
      for (let s = 0; s < segs; s++) {
        const jitter = (Math.random() - 0.5) * 0.42;
        const nx = cx + Math.cos(angle + jitter) * (len / segs);
        const ny = cy + Math.sin(angle + jitter) * (len / segs);
        tctx.strokeStyle = 'rgba(10, 26, 48, 0.72)';
        tctx.lineWidth = Math.max(0.8, depth * 0.75);
        tctx.beginPath(); tctx.moveTo(cx + 1.2, cy + 1.5); tctx.lineTo(nx + 1.2, ny + 1.5); tctx.stroke();
        tctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        tctx.lineWidth = Math.max(0.6, depth * 0.55);
        tctx.beginPath(); tctx.moveTo(cx, cy); tctx.lineTo(nx, ny); tctx.stroke();
        cx = nx; cy = ny;
      }
      if (depth > 1) {
        drawIceCrack(cx, cy, angle + 0.48 + (Math.random() - 0.5) * 0.25, len * 0.65, depth - 1);
        if (Math.random() > 0.35) drawIceCrack(cx, cy, angle - 0.52 + (Math.random() - 0.5) * 0.25, len * 0.58, depth - 1);
      }
    }
    for (let cIdx = 0; cIdx < 22; cIdx++) {
      const sx = tw * (0.16 + Math.random() * 0.68);
      const sy = th * (0.42 + (Math.random() - 0.5) * 0.2);
      const dir = (sy < th * 0.45 ? -1 : 1) * (0.35 + Math.random() * 1.1) + (sx < tw * 0.5 ? Math.PI * 0.12 : -Math.PI * 0.12);
      drawIceCrack(sx, sy, dir, 34 + Math.random() * 34, 3);
    }
    for (let sh = 0; sh < 45; sh++) {
      const sx = tw * (0.14 + Math.random() * 0.72);
      const sy = th * (0.28 + Math.random() * 0.44);
      const sz = 2.5 + Math.random() * 5;
      tctx.save(); tctx.translate(sx, sy); tctx.rotate(Math.random() * Math.PI);
      tctx.fillStyle = `rgba(235, 248, 255, ${0.42 + Math.random() * 0.45})`;
      tctx.beginPath(); tctx.moveTo(0, -sz); tctx.lineTo(sz * 0.8, sz * 0.4); tctx.lineTo(-sz * 0.7, sz * 0.7); tctx.closePath(); tctx.fill();
      tctx.restore();
    }
    for (let g = 0; g < 320; g++) {
      tctx.fillStyle = `rgba(255, 255, 255, ${0.25 + Math.random() * 0.58})`;
      tctx.beginPath(); tctx.arc(Math.random() * tw, Math.random() * th, 0.7 + Math.random() * 1.4, 0, Math.PI * 2); tctx.fill();
    }
    cardIceDataUrl = tc.toDataURL();
    return cardIceDataUrl;
  }

  function ensureRoot() {
    if (rootEl) return rootEl;
    rootEl = document.createElement('div');
    rootEl.id = 'winter-season-root';
    rootEl.setAttribute('aria-hidden', 'true');
    rootEl.innerHTML = `
      <svg width="0" height="0" style="position:absolute" aria-hidden="true">
        <defs>
          <radialGradient id="bGoldG" cx="45%" cy="42%" r="55%"><stop offset="0%" stop-color="#fff"/><stop offset="32%" stop-color="#ffefaa"/><stop offset="76%" stop-color="#e89c28"/><stop offset="100%" stop-color="#9c5a0b"/></radialGradient>
          <radialGradient id="bGoldA" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffe28a" stop-opacity="0.85"/><stop offset="45%" stop-color="#f0a830" stop-opacity="0.32"/><stop offset="100%" stop-color="#f0a830" stop-opacity="0"/></radialGradient>
          <radialGradient id="bRubyG" cx="45%" cy="42%" r="55%"><stop offset="0%" stop-color="#fff"/><stop offset="30%" stop-color="#ffb3bd"/><stop offset="75%" stop-color="#d92b48"/><stop offset="100%" stop-color="#7a0d22"/></radialGradient>
          <radialGradient id="bRubyA" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ff6b81" stop-opacity="0.8"/><stop offset="45%" stop-color="#d92b48" stop-opacity="0.3"/><stop offset="100%" stop-color="#d92b48" stop-opacity="0"/></radialGradient>
          <radialGradient id="bEmeraldG" cx="45%" cy="42%" r="55%"><stop offset="0%" stop-color="#fff"/><stop offset="30%" stop-color="#b4ffd9"/><stop offset="75%" stop-color="#22b573"/><stop offset="100%" stop-color="#0b5e39"/></radialGradient>
          <radialGradient id="bEmeraldA" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#5ff2aa" stop-opacity="0.78"/><stop offset="45%" stop-color="#22b573" stop-opacity="0.28"/><stop offset="100%" stop-color="#22b573" stop-opacity="0"/></radialGradient>
          <radialGradient id="bSapphireG" cx="45%" cy="42%" r="55%"><stop offset="0%" stop-color="#fff"/><stop offset="32%" stop-color="#c4ecff"/><stop offset="75%" stop-color="#3c9ee8"/><stop offset="100%" stop-color="#15508a"/></radialGradient>
          <radialGradient id="bSapphireA" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#87d4ff" stop-opacity="0.82"/><stop offset="45%" stop-color="#3c9ee8" stop-opacity="0.3"/><stop offset="100%" stop-color="#3c9ee8" stop-opacity="0"/></radialGradient>
          <radialGradient id="bAmberG" cx="45%" cy="42%" r="55%"><stop offset="0%" stop-color="#fff"/><stop offset="30%" stop-color="#ffd2a6"/><stop offset="75%" stop-color="#eb6e24"/><stop offset="100%" stop-color="#8c3208"/></radialGradient>
          <radialGradient id="bAmberA" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ff9f59" stop-opacity="0.8"/><stop offset="45%" stop-color="#eb6e24" stop-opacity="0.28"/><stop offset="100%" stop-color="#eb6e24" stop-opacity="0"/></radialGradient>
        </defs>
      </svg>
      <canvas id="winter-fx-canvas"></canvas>
      <canvas id="winter-fg-snow-canvas"></canvas>
      <div class="frost-viewport-frame"></div>
      <img src="props/border.png" alt="" class="prop-pine-garland">
      <img src="props/sleigh.png" alt="" class="prop-sleigh">
      <img src="props/bells.png" alt="" class="prop-bells">
      <img src="props/tree.png" alt="" class="prop-tree">
      <img src="props/snowman.png" alt="" class="prop-snowman">
      <svg class="garland-corner garland-left" viewBox="0 0 470 205" fill="none">
        <path d="M-12 22 Q 138 118 335 16" stroke="#243144" stroke-width="2.4"/>
        <path d="M-12 62 Q 178 166 430 8" stroke="#1d2838" stroke-width="2"/>
        <g id="w-garland-bulbs-left"></g>
      </svg>
      <svg class="garland-corner garland-right" viewBox="0 0 470 205" fill="none">
        <path d="M-12 22 Q 138 118 335 16" stroke="#243144" stroke-width="2.4"/>
        <path d="M-12 62 Q 178 166 430 8" stroke="#1d2838" stroke-width="2"/>
        <g id="w-garland-bulbs-right"></g>
      </svg>
    `;
    document.body.prepend(rootEl);

    // Populate colorful jewel-toned glass bulbs
    const pts = [[24,40],[76,60],[130,70],[186,64],[242,47],[296,25],[48,84],[112,104],[178,106],[246,91],[312,64],[378,32]];
    const palette = [['url(#bGoldG)','url(#bGoldA)'],['url(#bRubyG)','url(#bRubyA)'],['url(#bEmeraldG)','url(#bEmeraldA)'],['url(#bSapphireG)','url(#bSapphireA)'],['url(#bAmberG)','url(#bAmberA)']];
    ['w-garland-bulbs-left', 'w-garland-bulbs-right'].forEach(id => {
      const g = document.getElementById(id);
      const ns = 'http://www.w3.org/2000/svg';
      pts.forEach(([x, y], i) => {
        const [glassFill, auraFill] = palette[i % palette.length];
        const unit = document.createElementNS(ns, 'g');
        unit.setAttribute('class', 'bulb-unit');
        unit.style.setProperty('--dur', `${2.0 + (i % 4) * 0.45}s`);
        unit.style.setProperty('--delay', `${(i % 5) * 0.36}s`);

        const aura = document.createElementNS(ns, 'circle');
        aura.setAttribute('cx', x); aura.setAttribute('cy', y + 11); aura.setAttribute('r', '36'); aura.setAttribute('fill', auraFill);

        const socket = document.createElementNS(ns, 'rect');
        socket.setAttribute('x', x - 3.6); socket.setAttribute('y', y - 5); socket.setAttribute('width', '7.2'); socket.setAttribute('height', '7'); socket.setAttribute('rx', '1.5');
        socket.setAttribute('fill', '#2a3342'); socket.setAttribute('stroke', 'rgba(255,255,255,0.22)'); socket.setAttribute('stroke-width', '0.6');

        const glass = i % 3 === 1 ? document.createElementNS(ns, 'circle') : document.createElementNS(ns, 'path');
        if (i % 3 === 1) {
          glass.setAttribute('cx', x); glass.setAttribute('cy', y + 10.5); glass.setAttribute('r', '8.2');
        } else {
          glass.setAttribute('d', `M ${x - 3.4} ${y + 2} C ${x - 9.2} ${y + 8}, ${x - 8.5} ${y + 20}, ${x} ${y + 21} C ${x + 8.5} ${y + 20}, ${x + 9.2} ${y + 8}, ${x + 3.4} ${y + 2} Z`);
        }
        glass.setAttribute('fill', glassFill);

        const filament = document.createElementNS(ns, 'path');
        filament.setAttribute('d', `M ${x - 2} ${y + 9} Q ${x} ${y + 13} ${x + 2} ${y + 9}`);
        filament.setAttribute('stroke', '#fff'); filament.setAttribute('stroke-width', '1.1'); filament.setAttribute('fill', 'none');

        const spec = document.createElementNS(ns, 'ellipse');
        spec.setAttribute('cx', x - 2.8); spec.setAttribute('cy', y + 9); spec.setAttribute('rx', '1.3'); spec.setAttribute('ry', '3');
        spec.setAttribute('fill', 'rgba(255,255,255,0.68)');

        unit.append(aura, socket, glass, filament, spec);
        g.appendChild(unit);
      });
    });

    return rootEl;
  }

  function startLoop() {
    if (running) return;
    running = true;
    const canvas = document.getElementById('winter-fx-canvas');
    const fgCanvas = document.getElementById('winter-fg-snow-canvas');
    if (!canvas || !fgCanvas) return;
    const ctx = canvas.getContext('2d');
    const fgCtx = fgCanvas.getContext('2d');
    let w = canvas.width = fgCanvas.width = window.innerWidth;
    let h = canvas.height = fgCanvas.height = window.innerHeight;

    const onResize = () => {
      w = canvas.width = fgCanvas.width = window.innerWidth;
      h = canvas.height = fgCanvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const flakes = Array.from({ length: 85 }, (_, idx) => ({
      x: Math.random() * w, y: Math.random() * h,
      r: idx % 6 === 0 ? (8 + Math.random() * 7) : (1.5 + Math.random() * 3.1),
      crystal: idx % 6 === 0, bokeh: idx % 6 === 3,
      vy: 0.35 + Math.random() * 0.85, vx: (Math.random() - 0.5) * 0.3,
      rot: Math.random() * Math.PI, vrot: (Math.random() - 0.5) * 0.01,
      phase: Math.random() * Math.PI * 2, alpha: idx % 6 === 0 ? 0.36 : (0.18 + Math.random() * 0.42)
    }));

    const fgFlakes = Array.from({ length: 24 }, (_, idx) => ({
      x: Math.random() * w, y: Math.random() * h,
      r: idx % 4 === 0 ? (6 + Math.random() * 5) : (2 + Math.random() * 2.5),
      crystal: idx % 4 === 0,
      vy: 0.65 + Math.random() * 0.9, vx: (Math.random() - 0.5) * 0.45,
      rot: Math.random() * Math.PI, vrot: (Math.random() - 0.5) * 0.014,
      phase: Math.random() * Math.PI * 2, alpha: idx % 4 === 0 ? 0.42 : (0.28 + Math.random() * 0.32)
    }));

    const shells = [], flashes = [], sparks = [];
    function launchShell() {
      if (!running) return;
      const x = w * (0.12 + Math.random() * 0.76);
      const startY = h * 0.55, targetY = h * (0.1 + Math.random() * 0.25);
      shells.push({ x, y: startY, vx: (Math.random() - 0.5) * 1.1, vy: -(Math.sqrt(2 * 0.14 * (startY - targetY))), trail: [] });
    }
    function detonate(cx, cy) {
      const isGold = Math.random() > 0.22;
      const colors = isGold ? ['#fff9e2', '#ffe08c', '#e8a235', '#ffbe55'] : ['#f0f9ff', '#9bd6ff', '#ffe08c', '#ffffff'];
      flashes.push({ x: cx, y: cy, life: 1, r: 95 + Math.random() * 45, gold: isGold });
      const count = 88 + Math.floor(Math.random() * 28);
      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2, phi = Math.acos(2 * Math.random() - 1);
        const speed = (1.8 + Math.random() * 3.4) * (0.65 + 0.35 * Math.sin(phi));
        sparks.push({
          x: cx, y: cy, trail: [{ x: cx, y: cy }],
          vx: Math.sin(phi) * Math.cos(theta) * speed, vy: Math.sin(phi) * Math.sin(theta) * speed * 0.85 - 0.4,
          drag: 0.968 + Math.random() * 0.015, life: 1, decay: 0.008 + Math.random() * 0.007,
          color: colors[Math.floor(Math.random() * colors.length)], crackle: Math.random() > 0.72, twinkle: Math.random() * Math.PI * 2
        });
      }
    }
    detonate(w * 0.68, h * 0.18);
    shellTimerId = setInterval(launchShell, 1500);

    function drawCrystal(targetCtx, x, y, r, rot, alpha) {
      targetCtx.save(); targetCtx.translate(x, y); targetCtx.rotate(rot);
      targetCtx.strokeStyle = `rgba(220, 242, 255, ${alpha})`; targetCtx.lineWidth = 1.05;
      for (let i = 0; i < 6; i++) {
        targetCtx.rotate(Math.PI / 3);
        targetCtx.beginPath();
        targetCtx.moveTo(0, 0); targetCtx.lineTo(0, -r);
        targetCtx.moveTo(0, -r * 0.42); targetCtx.lineTo(-r * 0.2, -r * 0.62);
        targetCtx.moveTo(0, -r * 0.42); targetCtx.lineTo(r * 0.2, -r * 0.62);
        targetCtx.moveTo(0, -r * 0.7); targetCtx.lineTo(-r * 0.18, -r * 0.88);
        targetCtx.moveTo(0, -r * 0.7); targetCtx.lineTo(r * 0.18, -r * 0.88);
        targetCtx.stroke();
      }
      targetCtx.restore();
    }

    function tick() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      fgCtx.clearRect(0, 0, w, h);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = shells.length - 1; i >= 0; i--) {
        const s = shells[i];
        s.x += s.vx; s.y += s.vy; s.vy += 0.14;
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 9) s.trail.shift();
        for (let t = 1; t < s.trail.length; t++) {
          const frac = t / s.trail.length;
          ctx.globalAlpha = frac * 0.65; ctx.strokeStyle = '#ffe5a3'; ctx.lineWidth = 1.8 * frac;
          ctx.beginPath(); ctx.moveTo(s.trail[t - 1].x, s.trail[t - 1].y); ctx.lineTo(s.trail[t].x, s.trail[t].y); ctx.stroke();
        }
        if (s.vy >= -0.4) { detonate(s.x, s.y); shells.splice(i, 1); }
      }
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i]; f.life -= 0.022;
        if (f.life <= 0) { flashes.splice(i, 1); continue; }
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        g.addColorStop(0, f.gold ? `rgba(255,215,130,${f.life * 0.34})` : `rgba(165,220,255,${f.life * 0.3})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.042; p.vx *= p.drag; p.vy *= p.drag; p.life -= p.decay; p.twinkle += 0.38;
        p.trail.push({ x: p.x, y: p.y }); if (p.trail.length > 15) p.trail.shift();
        if (p.life <= 0) { sparks.splice(i, 1); continue; }
        const shimmer = p.crackle && p.life < 0.45 ? (Math.sin(p.twinkle * 2) > 0.2 ? 1 : 0.15) : (0.78 + 0.22 * Math.sin(p.twinkle));
        for (let t = 1; t < p.trail.length; t++) {
          const frac = t / p.trail.length;
          ctx.globalAlpha = Math.max(0, p.life * frac * 0.85 * shimmer); ctx.strokeStyle = p.color; ctx.lineWidth = Math.max(0.4, 2.1 * frac * p.life);
          ctx.beginPath(); ctx.moveTo(p.trail[t - 1].x, p.trail[t - 1].y); ctx.lineTo(p.trail[t].x, p.trail[t].y); ctx.stroke();
        }
        ctx.globalAlpha = Math.max(0, p.life * shimmer); ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.35 * p.life, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      for (const f of flakes) {
        f.phase += 0.013; f.x += f.vx + Math.sin(f.phase) * 0.28; f.y += f.vy; f.rot += f.vrot;
        if (f.y > h + 16) { f.y = -16; f.x = Math.random() * w; }
        if (f.x > w + 16) f.x = -16; if (f.x < -16) f.x = w + 16;
        if (f.crystal) drawCrystal(ctx, f.x, f.y, f.r, f.rot, f.alpha);
        else if (f.bokeh) {
          const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.2);
          g.addColorStop(0, `rgba(225,242,255,${f.alpha * 0.8})`); g.addColorStop(1, 'rgba(225,242,255,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 2.2, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(230,244,255,${f.alpha})`; ctx.fill();
        }
      }
      for (const f of fgFlakes) {
        f.phase += 0.015; f.x += f.vx + Math.sin(f.phase) * 0.38; f.y += f.vy; f.rot += f.vrot;
        if (f.y > h + 16) { f.y = -16; f.x = Math.random() * w; }
        if (f.x > w + 16) f.x = -16; if (f.x < -16) f.x = w + 16;
        if (f.crystal) drawCrystal(fgCtx, f.x, f.y, f.r, f.rot, f.alpha);
        else {
          const g = fgCtx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.8);
          g.addColorStop(0, `rgba(238,248,255,${f.alpha})`); g.addColorStop(1, 'rgba(238,248,255,0)');
          fgCtx.fillStyle = g; fgCtx.beginPath(); fgCtx.arc(f.x, f.y, f.r * 1.8, 0, Math.PI * 2); fgCtx.fill();
        }
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    running = false;
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    if (shellTimerId) { clearInterval(shellTimerId); shellTimerId = null; }
  }

  function decorateInnerDOM() {
    const fUrl = buildFrostCornerUrl();
    const iceUrl = buildFrozenCardUrl();

    // Decorate topbar with bows, hanging ornaments, and 2027
    const topbar = document.querySelector('.topbar');
    if (topbar && !topbar.querySelector('.prop-bow-left')) {
      topbar.insertAdjacentHTML('beforeend', `
        <img src="props/bow.png" alt="" class="prop-bow-left" aria-hidden="true">
        <img src="props/bow.png" alt="" class="prop-bow-right" aria-hidden="true">
        <img src="props/ornaments.png" alt="" class="prop-ornaments-header" aria-hidden="true">
      `);
      const brand = topbar.querySelector('.brand-lockup');
      if (brand && !brand.querySelector('.prop-2027-header')) {
        brand.insertAdjacentHTML('afterend', `<img src="props/2027.png" alt="2027" class="prop-2027-header" aria-hidden="true">`);
      }
    }

    // Add organic hoarfrost corners to setup/scorecard/form panels
    document.querySelectorAll('.card-panel, .lobby-start, .scorecard-panel, .form-panel').forEach(el => {
      if (el.querySelector('.frost-img')) return;
      ['tl', 'tr', 'bl', 'br'].forEach(pos => {
        const img = document.createElement('img');
        img.src = fUrl; img.alt = ''; img.setAttribute('aria-hidden', 'true');
        img.className = `frost-img frost-${pos}`;
        el.appendChild(img);
      });
    });

    // Add Santa hat to lobby-start summary card
    const lobbyStart = document.querySelector('.lobby-start');
    if (lobbyStart && !lobbyStart.querySelector('.prop-hat')) {
      lobbyStart.insertAdjacentHTML('beforeend', `<img src="props/hat.png" alt="" class="prop-hat" aria-hidden="true">`);
    }

    // Completely freeze & ice-crack the Live Gameplay .ticket card + add overlapping Santa hat
    document.querySelectorAll('.ticket').forEach(t => {
      if (t.querySelector('.ticket-fx-clip')) return;
      t.insertAdjacentHTML('afterbegin', `
        <div class="ticket-fx-clip" aria-hidden="true">
          <img src="${iceUrl}" alt="" class="ticket-ice-sheet">
          <div class="ticket-snow-ledge"></div>
        </div>
        <img src="props/hat.png" alt="" class="prop-hat" aria-hidden="true">
      `);
      ['tl', 'tr', 'bl', 'br'].forEach(pos => {
        const img = document.createElement('img');
        img.src = fUrl; img.alt = ''; img.setAttribute('aria-hidden', 'true');
        img.className = `frost-img frost-${pos}`;
        t.appendChild(img);
      });
    });
  }

  window.syncWinterInnerTheme = function (isInnerPage) {
    if (!isInnerPage) {
      delete document.body.dataset.season;
      stopLoop();
      return;
    }
    ensureRoot();
    document.body.dataset.season = 'winter-newyear';
    startLoop();
    decorateInnerDOM();
  };
})();
