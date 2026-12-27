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

  /* ── waves: points on a 600 x 260 design grid, stretched to the window ── */
  const WAVES = [
    { alpha: 0.75, phase: 0, speed: 1, start: [-20, 220], curves: [
      [150, 260, 230, 20, 420, 60], [610, 100, 560, 150, 620, 20]], edge: [620, 100], back: [
      [540, 230, 470, 130, 380, 140], [290, 150, 200, 320, -20, 270]] },
    { alpha: 0.45, phase: 2.1, speed: 0.8, start: [-20, 130], curves: [
      [120, 170, 250, 0, 400, 20], [550, 40, 560, 60, 620, -20]], edge: [620, 30], back: [
      [520, 140, 440, 60, 350, 90], [260, 120, 130, 250, -20, 190]] },
    { alpha: 0.4, phase: 4.2, speed: 1.25, start: [-20, 250], curves: [
      [130, 200, 240, 230, 360, 200], [480, 170, 540, 230, 620, 180]], edge: [620, 250], back: [
      [520, 290, 440, 240, 340, 265], [220, 290, 100, 260, -20, 300]] }
  ];
  /* gradient start and end for each wave */
  const COLORS = {
    light: [['#6cc4ee', '#7edcc6'], ['#7aa9ee', '#8fd3f4'], ['#4fc3c9', '#a5e6c0']],
    dark:  [['#1d5c85', '#17655f'], ['#2b4a8c', '#1f6f93'], ['#125863', '#1e7a62']]
  };
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');

  function frame(t) {
    cx.clearRect(0, 0, W, H);
    const colors = COLORS[document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'];
    WAVES.forEach((w, i) => {
      const time = still.matches ? 0 : t * 0.0006 * w.speed;   // 0.0006 = wave speed
      const pt = (x, y) => [
        x / 600 * W,
        (y + Math.sin(time + x * 0.01 + w.phase) * 38) / 260 * H   // 38 = up and down distance
      ];
      const curve = c => cx.bezierCurveTo(...pt(c[0], c[1]), ...pt(c[2], c[3]), ...pt(c[4], c[5]));
      const fill = cx.createLinearGradient(0, 0, W, H);
      fill.addColorStop(0, colors[i][0]); fill.addColorStop(1, colors[i][1]);
      cx.fillStyle = fill;
      cx.globalAlpha = w.alpha;
      cx.beginPath();
      cx.moveTo(...pt(...w.start));
      w.curves.forEach(curve);
      cx.lineTo(...pt(...w.edge));
      w.back.forEach(curve);
      cx.closePath();
      cx.fill();
    });
    cx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();