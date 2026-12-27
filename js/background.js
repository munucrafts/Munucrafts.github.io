/* Background: three flowing waves, day and night colours */
(() => {
  const canvas = document.getElementById('bg'), cx = canvas.getContext('2d');
  let W, H;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  /* ── waves: heights are fractions of the window height ── */
  const WAVES = [
    { y: 0.38, amp: 0.10, thick: 0.13, len: 1.1, speed: 1,    phase: 0 },
    { y: 0.56, amp: 0.12, thick: 0.11, len: 0.9, speed: -0.75, phase: 2.1 },
    { y: 0.76, amp: 0.09, thick: 0.14, len: 1.3, speed: 1.2,  phase: 4.2 }
  ];
  /* one colour per wave (r, g, b) */
  const COLORS = {
    light: ['39, 147, 201', '80, 126, 214', '32, 168, 156'],
    dark:  ['56, 160, 220', '92, 122, 224', '40, 172, 156']
  };
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');

  function frame(t) {
    cx.clearRect(0, 0, W, H);
    const colors = COLORS[document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'];
    const L = Math.hypot(W, H);            // long enough to reach past the corners when tilted
    cx.save();
    cx.translate(W / 2, H / 2);
    cx.rotate(20 * Math.PI / 180);         // positive = falls from top left to bottom right
    cx.translate(-L / 2, -H / 2);
    WAVES.forEach((w, i) => {
      const time = still.matches ? 0 : t * 0.0005 * w.speed;   // 0.0005 = wave speed
      const top = [], bottom = [];
      for (let k = 0; k <= 120; k++) {
        const u = k / 120, a = u * Math.PI * 2 * w.len + w.phase;
        const y = w.y + w.amp * Math.sin(a - time) + w.amp * 0.35 * Math.sin(a * 2.1 + time * 0.6);
        const half = w.thick / 2 * (0.65 + 0.35 * Math.sin(a * 1.4 + time * 0.8));   // swells and narrows
        top.push([u * L, (y - half) * H]);
        bottom.push([u * L, (y + half) * H]);
      }
      const fill = cx.createLinearGradient(0, 0, L, 0);
      fill.addColorStop(0, `rgba(${colors[i]}, 0.16)`);
      fill.addColorStop(0.5, `rgba(${colors[i]}, 0.38)`);
      fill.addColorStop(1, `rgba(${colors[i]}, 0.20)`);
      cx.fillStyle = fill;
      cx.beginPath();
      top.forEach(p => cx.lineTo(p[0], p[1]));
      bottom.reverse().forEach(p => cx.lineTo(p[0], p[1]));
      cx.closePath();
      cx.fill();
      cx.strokeStyle = `rgba(${colors[i]}, 0.7)`;
      cx.lineWidth = 1.5;
      cx.beginPath();
      top.forEach(p => cx.lineTo(p[0], p[1]));
      cx.stroke();
    });
    cx.restore();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();