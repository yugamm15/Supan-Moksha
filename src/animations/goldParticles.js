/**
 * Gold dust on a single canvas, used by the palace-door intro.
 *
 * Modes
 *  • idle    — a few motes drifting up through the dark
 *  • burst   — call burst(x, y, h) to spray light out of the door seam
 *  • warp    — streaks rush outward as the camera flies through the doorway
 *  • reveal  — soft gold motes floating over the ivory name card
 */
const GOLDS = ['255,236,190', '246,214,140', '233,193,110', '255,247,225'];

export function createGoldParticles(canvas) {
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let dpr = 1;
  let mode = 'idle';
  let raf = 0;
  let last = performance.now();
  let warpSpeed = 0;
  const parts = [];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const rand = (a, b) => a + Math.random() * (b - a);
  const color = () => GOLDS[(Math.random() * GOLDS.length) | 0];

  function spawnMote(light = false) {
    parts.push({
      kind: 'mote',
      x: rand(0, w),
      y: rand(h * 0.2, h + 20),
      vx: rand(-0.15, 0.15),
      vy: rand(-0.55, -0.15),
      size: rand(0.8, light ? 2.6 : 2.2),
      life: 0,
      max: rand(180, 420),
      tw: rand(0, Math.PI * 2),
      c: light ? '196,150,72' : color(),
    });
  }

  function burst(x, y, height, count = 240) {
    for (let i = 0; i < count; i++) {
      const dir = Math.random() < 0.5 ? -1 : 1;
      const speed = rand(1.5, 9) * (Math.random() < 0.15 ? 1.8 : 1);
      parts.push({
        kind: 'spark',
        x: x + rand(-4, 4),
        y: y + rand(-height / 2, height / 2),
        vx: dir * speed * rand(0.4, 1),
        vy: rand(-2.5, 1.2),
        size: rand(0.8, 3.2),
        life: 0,
        max: rand(60, 150),
        c: color(),
      });
    }
  }

  function setMode(m) {
    mode = m;
    if (m === 'warp') warpSpeed = 2;
    if (m === 'reveal') {
      // clear the night-time dust, then float a few gold motes on ivory
      parts.length = 0;
      for (let i = 0; i < 38; i++) spawnMote(true);
    }
  }

  function spawnWarp() {
    const a = rand(0, Math.PI * 2);
    const r = rand(4, 40);
    parts.push({
      kind: 'streak',
      x: w / 2 + Math.cos(a) * r,
      y: h * 0.55 + Math.sin(a) * r,
      a,
      v: rand(2, 6),
      size: rand(0.6, 2),
      life: 0,
      max: 90,
      c: color(),
    });
  }

  function frame(now) {
    const dt = Math.min(3, (now - last) / 16.67);
    last = now;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = mode === 'reveal' ? 'source-over' : 'lighter';

    if (mode === 'idle' && parts.length < 46 && Math.random() < 0.3) spawnMote();
    if (mode === 'reveal' && parts.length < 38 && Math.random() < 0.2) spawnMote(true);
    if (mode === 'warp') {
      warpSpeed = Math.min(warpSpeed * 1.06, 60);
      for (let i = 0; i < 9; i++) spawnWarp();
    }

    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life += dt;
      const k = p.life / p.max;
      if (k >= 1 || p.x < -60 || p.x > w + 60 || p.y < -60 || p.y > h + 60) {
        parts.splice(i, 1);
        continue;
      }
      if (p.kind === 'mote') {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.tw += 0.05 * dt;
        const alpha = Math.sin(Math.PI * k) * (0.45 + 0.4 * Math.sin(p.tw));
        dot(p.x, p.y, p.size, p.c, alpha, mode !== 'reveal');
      } else if (p.kind === 'spark') {
        p.vx *= Math.pow(0.965, dt);
        p.vy = p.vy * Math.pow(0.965, dt) - 0.015 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        dot(p.x, p.y, p.size, p.c, (1 - k) * 0.95, true);
      } else {
        const step = (p.v + warpSpeed * (0.3 + k)) * dt;
        const x0 = p.x;
        const y0 = p.y;
        p.x += Math.cos(p.a) * step;
        p.y += Math.sin(p.a) * step;
        ctx.strokeStyle = `rgba(${p.c},${Math.min(1, k * 3) * 0.85})`;
        ctx.lineWidth = p.size * (1 + k * 2);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x0 - Math.cos(p.a) * step * 2, y0 - Math.sin(p.a) * step * 2);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
    }
    raf = requestAnimationFrame(frame);
  }

  function dot(x, y, r, c, a, glow) {
    if (a <= 0) return;
    if (glow) {
      ctx.fillStyle = `rgba(${c},${a * 0.18})`;
      ctx.beginPath();
      ctx.arc(x, y, r * 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = `rgba(${c},${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  raf = requestAnimationFrame(frame);

  return {
    burst,
    setMode,
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      parts.length = 0;
    },
  };
}
