


/* ════════════════════════════════════════════════════════════
   1. NEURAL NETWORK CANVAS ANIMATION
   ════════════════════════════════════════════════════════════ */
(function initNeuralCanvas() {
  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H;
  const nodes         = [];
  const NODE_COUNT    = 80;
  const EDGE_DISTANCE = 120;
  const MOUSE_PULL    = 160;

  const mouse = { x: -9999, y: -9999 };

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  class Node {
    constructor() { this.reset(); }
    reset() {
      this.x     = Math.random() * W;
      this.y     = Math.random() * H;
      this.vx    = (Math.random() - 0.5) * 0.4;
      this.vy    = (Math.random() - 0.5) * 0.4;
      this.r     = Math.random() * 2 + 1;
      this.alpha = Math.random() * 0.5 + 0.3;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,245,196,${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < NODE_COUNT; i++) nodes.push(new Node());

  function drawEdges() {
    for (let i = 0; i < nodes.length; i++) {
      const ni = nodes[i];

      for (let j = i + 1; j < nodes.length; j++) {
        const nj = nodes[j];
        const d  = Math.hypot(ni.x - nj.x, ni.y - nj.y);
        if (d < EDGE_DISTANCE) {
          ctx.beginPath();
          ctx.moveTo(ni.x, ni.y);
          ctx.lineTo(nj.x, nj.y);
          ctx.strokeStyle = `rgba(0,245,196,${0.08 * (1 - d / EDGE_DISTANCE)})`;
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }

      const dm = Math.hypot(ni.x - mouse.x, ni.y - mouse.y);
      if (dm < MOUSE_PULL) {
        ctx.beginPath();
        ctx.moveTo(ni.x, ni.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(124,111,205,${0.2 * (1 - dm / MOUSE_PULL)})`;
        ctx.lineWidth   = 0.8;
        ctx.stroke();
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    nodes.forEach(n => { n.update(); n.draw(); });
    drawEdges();
    requestAnimationFrame(animate);
  }
  animate();
})();


/* ════════════════════════════════════════════════════════════
   2. CUSTOM CURSOR
   ════════════════════════════════════════════════════════════ */
(function initCursor() {
  const dot  = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  document.addEventListener('mousemove', e => {
    dot.style.left  = e.clientX + 'px';
    dot.style.top   = e.clientY + 'px';
    setTimeout(() => {
      ring.style.left = e.clientX + 'px';
      ring.style.top  = e.clientY + 'px';
    }, 80);
  });

  document.querySelectorAll('a, button, input').forEach(el => {
    el.addEventListener('mouseenter', () => dot.classList.add('hovered'));
    el.addEventListener('mouseleave', () => dot.classList.remove('hovered'));
  });
})();


/* ════════════════════════════════════════════════════════════
   3. SCROLL-TRIGGERED FADE-UP ANIMATIONS
   ════════════════════════════════════════════════════════════ */
(function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
})();


/* ════════════════════════════════════════════════════════════
   4. HERO TYPEWRITER — ROLE CYCLING
   ════════════════════════════════════════════════════════════ */
(function initTypewriter() {
  const roleEl = document.querySelector('.hero-role');
  if (!roleEl) return;

  const roles   = ['GenAI Engineer', 'LLM Architect', 'RAG Specialist', 'AI Systems Builder'];
  const PREFIX  = '// ';
  const TYPE_MS = 80;
  const DEL_MS  = 40;
  const PAUSE   = 2000;

  let roleIdx  = 0;
  let charIdx  = 0;
  let deleting = false;

  function tick() {
    const full = PREFIX + roles[roleIdx];
    if (!deleting) {
      charIdx++;
      roleEl.textContent = full.slice(0, charIdx);
      if (charIdx === full.length) { deleting = true; setTimeout(tick, PAUSE); return; }
      setTimeout(tick, TYPE_MS);
    } else {
      charIdx--;
      roleEl.textContent = full.slice(0, charIdx);
      if (charIdx === PREFIX.length) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; }
      setTimeout(tick, DEL_MS);
    }
  }
  tick();
})();

