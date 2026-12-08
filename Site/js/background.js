/* ── BG: slowly rotating wireframe polyhedra, true 3D projection ── */
    const bgCanvas = document.getElementById('bg'), bgCx = bgCanvas.getContext('2d');
    let bgW, bgH, bgDPR;

    function resizeBg() {
      bgDPR = Math.min(window.devicePixelRatio || 1, 2);
      bgW = window.innerWidth;
      bgH = window.innerHeight;
      bgCanvas.width = bgW * bgDPR;
      bgCanvas.height = bgH * bgDPR;
      bgCanvas.style.width = bgW + 'px';
      bgCanvas.style.height = bgH + 'px';
      bgCx.setTransform(bgDPR, 0, 0, bgDPR, 0, 0);
    }
    window.addEventListener('resize', resizeBg);
    resizeBg();

    // Keep the wireframe shapes confined to the empty margin outside the
    // content column, so they can never sit behind header, tabs, or cards.
    let siteLeft = 0, siteRight = 0;
    function measureSite() {
      const siteEl = document.querySelector('.site');
      if (!siteEl) return;
      const r = siteEl.getBoundingClientRect();
      siteLeft = r.left;
      siteRight = r.right;
    }
    window.addEventListener('resize', measureSite);
    window.addEventListener('load', measureSite);

    // icosahedron: 12 vertices, 30 edges
    const PHI = (1 + Math.sqrt(5)) / 2;
    const ICO_VERTS = [
      [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
      [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
      [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1]
    ];
    const ICO_EDGES = [
      [0,11],[0,5],[0,1],[0,7],[0,10],
      [1,5],[1,7],[1,9],[1,8],
      [2,10],[2,11],[2,3],[2,6],[2,4],
      [3,4],[3,6],[3,8],[3,9],
      [4,5],[4,9],[4,11],
      [5,9],[5,11],
      [6,7],[6,8],[6,10],
      [7,8],[7,10],
      [8,9],
      [10,11]
    ];

    const SHAPES = [
      { side: 'right', yr: 0.6, scale: 130, speedY: 0.0002, speedX: 0.0002, phaseY: 2.0,   phaseX: 1.2, focal: 520 },
      { side: 'left',  yr: 0.8, scale: 100,  speedY: -0.00012, speedX: 0.00001, phaseY: 2.4, phaseX: 0.4, focal: 520 }
    ];

    function bgFrame(t) {
      bgCx.clearRect(0, 0, bgW, bgH);

      measureSite();

      SHAPES.forEach(shape => {
        const margin = shape.side === 'right' ? (bgW - siteRight) : siteLeft;
        const roomy = margin >= 90;
        const scale = roomy ? Math.min(shape.scale, margin) : shape.scale * 0.8;
        const cx = roomy
          ? (shape.side === 'right' ? siteRight + margin / 2 : margin / 2)
          : (shape.side === 'right' ? bgW - 30 : 30);
        const cy = bgH * shape.yr;
        const rotY = t * shape.speedY + shape.phaseY;
        const rotX = t * shape.speedX + shape.phaseX;
        const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

        const projected = ICO_VERTS.map(([x, y, z]) => {
          const x1 = x * cosY + z * sinY;
          const z1 = -x * sinY + z * cosY;
          const y1 = y;

          const y2 = y1 * cosX - z1 * sinX;
          const z2 = y1 * sinX + z1 * cosX;

          const pf = shape.focal / (shape.focal + z2 * scale * 0.5);
          return {
            x: cx + x1 * scale * pf,
            y: cy + y2 * scale * pf,
            z: z2
          };
        });

        ICO_EDGES.forEach(([a, b]) => {
          const pa = projected[a], pb = projected[b];
          const avgZ = (pa.z + pb.z) / 2;
          const alpha = 0.25 + Math.max(0, (avgZ + 1.6) / 3.2) * 0.75;
          bgCx.strokeStyle = `rgba(150,200,240,${alpha.toFixed(1)})`;
          bgCx.lineWidth = 1;
          bgCx.beginPath();
          bgCx.moveTo(pa.x, pa.y);
          bgCx.lineTo(pb.x, pb.y);
          bgCx.stroke();
        });
      });

      requestAnimationFrame(bgFrame);
    }
    requestAnimationFrame(bgFrame);
