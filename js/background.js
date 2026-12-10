/* Background: slowly rotating wireframe icosahedra in the side margins */
(() => {
  const canvas = document.getElementById('bg'), cx = canvas.getContext('2d');
  let W, H, siteLeft = 0, siteRight = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function measureSite() {
    const el = document.querySelector('.site');
    if (!el) return;
    const r = el.getBoundingClientRect();
    siteLeft = r.left; siteRight = r.right;
  }
  window.addEventListener('resize', resize);
  resize();

  const PHI = (1 + Math.sqrt(5)) / 2;
  const VERTS = [[-1,PHI,0],[1,PHI,0],[-1,-PHI,0],[1,-PHI,0],[0,-1,PHI],[0,1,PHI],[0,-1,-PHI],[0,1,-PHI],[PHI,0,-1],[PHI,0,1],[-PHI,0,-1],[-PHI,0,1]];
  const EDGES = [[0,11],[0,5],[0,1],[0,7],[0,10],[1,5],[1,7],[1,9],[1,8],[2,10],[2,11],[2,3],[2,6],[2,4],[3,4],[3,6],[3,8],[3,9],[4,5],[4,9],[4,11],[5,9],[5,11],[6,7],[6,8],[6,10],[7,8],[7,10],[8,9],[10,11]];
  const SHAPES = [
    { side: 'right', yr: 0.6, scale: 130, speedY: 0.0002, speedX: 0.0002, phaseY: 2.0, phaseX: 1.2, focal: 520 },
    { side: 'left', yr: 0.8, scale: 100, speedY: -0.00012, speedX: 0.00001, phaseY: 2.4, phaseX: 0.4, focal: 520 }
  ];

  function frame(t) {
    cx.clearRect(0, 0, W, H);
    const css = getComputedStyle(document.documentElement);
    const wire = css.getPropertyValue('--wire').trim(), wireA = parseFloat(css.getPropertyValue('--wire-alpha')) || 1;
    measureSite();
    SHAPES.forEach(s => {
      const margin = s.side === 'right' ? (W - siteRight) : siteLeft;
      const roomy = margin >= 90;
      const scale = roomy ? Math.min(s.scale, margin) : s.scale * 0.8;
      const ox = roomy ? (s.side === 'right' ? siteRight + margin / 2 : margin / 2) : (s.side === 'right' ? W - 30 : 30);
      const oy = H * s.yr;
      const rY = t * s.speedY + s.phaseY, rX = t * s.speedX + s.phaseX;
      const cY = Math.cos(rY), sY = Math.sin(rY), cX = Math.cos(rX), sX = Math.sin(rX);
      const P = VERTS.map(([x, y, z]) => {
        const x1 = x * cY + z * sY, z1 = -x * sY + z * cY;
        const y2 = y * cX - z1 * sX, z2 = y * sX + z1 * cX;
        const pf = s.focal / (s.focal + z2 * scale * 0.5);
        return { x: ox + x1 * scale * pf, y: oy + y2 * scale * pf, z: z2 };
      });
      EDGES.forEach(([a, b]) => {
        const alpha = 0.25 + Math.max(0, ((P[a].z + P[b].z) / 2 + 1.6) / 3.2) * 0.75;
        cx.strokeStyle = `rgba(${wire}, ${(alpha * wireA).toFixed(2)})`;
        cx.lineWidth = 1;
        cx.beginPath(); cx.moveTo(P[a].x, P[a].y); cx.lineTo(P[b].x, P[b].y); cx.stroke();
      });
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
