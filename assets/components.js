/* ── Shared navbar & footer injection ────────────────────── */

const NAV = `
<nav id="nav">
  <div class="nav-wrap">
    <a href="index.html" class="nav-logo">
      <span class="nav-logo-name">Praful Singru Lab</span>
      <span class="nav-logo-sub">NISER Bhubaneswar &ensp;·&ensp; Neuroscience</span>
    </a>
    <div class="nav-links" id="navLinks">
      <a href="index.html">Home</a>
      <a href="research.html">Research</a>
      <a href="people.html">People</a>
      <a href="publications.html">Publications</a>
      <a href="join.html">Join Us</a>
    </div>
    <div class="ham" id="ham" role="button" aria-label="Menu" tabindex="0">
      <span></span><span></span><span></span>
    </div>
  </div>
  <div class="mob-nav" id="mobNav">
    <a href="index.html">Home</a>
    <a href="research.html">Research</a>
    <a href="people.html">People</a>
    <a href="publications.html">Publications</a>
    <a href="join.html">Join Us</a>
  </div>
</nav>`;

const FOOTER = `
<footer>
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <div class="footer-brand-name">Praful Singru Lab</div>
        <div class="footer-brand-inst">
          School of Biological Sciences<br>
          National Institute of Science Education and Research<br>
          P.O. Jatni, Bhubaneswar, Odisha 752050, India
        </div>
      </div>
      <div>
        <div class="footer-col-head">Navigate</div>
        <div class="footer-col">
          <a href="index.html">Home</a>
          <a href="research.html">Research</a>
          <a href="people.html">People</a>
          <a href="publications.html">Publications</a>
          <a href="join.html">Join Us</a>
        </div>
      </div>
      <div>
        <div class="footer-col-head">Research</div>
        <div class="footer-col">
          <a href="research.html#maternal">Maternal Circuits</a>
          <a href="research.html#hypothalamus">Hypothalamic Regulation</a>
          <a href="research.html#threat">Threat &amp; Aggression</a>
          <a href="research.html#neuroendocrine">Neuroendocrine Signaling</a>
        </div>
      </div>
      <div>
        <div class="footer-col-head">Connect</div>
        <div class="footer-col">
          <a href="mailto:praful@niser.ac.in">praful@niser.ac.in</a>
          <a href="https://scholar.google.com" target="_blank" rel="noopener">Google Scholar</a>
          <a href="https://orcid.org" target="_blank" rel="noopener">ORCID</a>
          <a href="https://niser.ac.in" target="_blank" rel="noopener">NISER Profile</a>
          <a href="join.html">Open Positions</a>
        </div>
      </div>
    </div>
    <div class="footer-base">
      <span>© 2025 Praful Singru Lab — NISER Bhubaneswar</span>
      <span>School of Biological Sciences</span>
    </div>
  </div>
</footer>`;

/* ── Init ──────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  // Inject nav
  const np = document.getElementById('nav-ph');
  if (np) np.outerHTML = NAV;

  // Inject footer
  const fp = document.getElementById('footer-ph');
  if (fp) fp.outerHTML = FOOTER;

  // Active link
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#navLinks a, .mob-nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  // Hamburger
  document.addEventListener('click', e => {
    if (e.target.closest('#ham')) {
      document.getElementById('mobNav')?.classList.toggle('open');
    } else if (!e.target.closest('#nav')) {
      document.getElementById('mobNav')?.classList.remove('open');
    }
  });

  // Scroll → solid nav
  const nav = document.getElementById('nav');
  if (nav) {
    const tick = () => nav.classList.toggle('solid', scrollY > 30);
    addEventListener('scroll', tick, { passive: true });
    tick();
  }

  // Neural canvas (hero only)
  const canvas = document.getElementById('neuralCanvas');
  if (canvas) drawNeuralNet(canvas);

  // Pub year filter
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      const yr = btn.dataset.yr;
      document.querySelectorAll('.pub-year-block').forEach(b => {
        b.style.display = (yr === 'all' || b.dataset.yr === yr) ? '' : 'none';
      });
    });
  });
});

/* ── Neural net canvas animation ──────────────────────────── */
function drawNeuralNet(canvas) {
  const ctx = canvas.getContext('2d');
  let W, H, nodes;
  const NODE_COUNT = 55;
  const MAX_DIST   = 180;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r:  Math.random() * 1.6 + 0.6,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);

    // move
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });

    // edges
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < MAX_DIST) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(192,154,60,${(1 - d / MAX_DIST) * 0.13})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }

    // nodes
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(232,213,163,0.35)';
      ctx.fill();
    });

    requestAnimationFrame(frame);
  }

  resize();
  addEventListener('resize', resize);
  frame();
}
