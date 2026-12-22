/**
 * Lightweight Floating Purple Particles Canvas
 * GPU-friendly 60fps particle field with subtle constellation links
 * Automatically disables when user prefers reduced motion.
 */
(function initParticles() {
  const canvas = document.getElementById("particlesCanvas");
  if (!canvas) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let animationId = null;
  const pointer = { x: null, y: null, radius: 130 };

  const palette = [
    "rgba(168, 85, 247, 0.55)",
    "rgba(192, 132, 252, 0.5)",
    "rgba(124, 58, 237, 0.45)",
    "rgba(232, 121, 249, 0.4)"
  ];

  function createParticle() {
    const speed = 0.25 + Math.random() * 0.45;
    const angle = Math.random() * Math.PI * 2;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 1.2 + Math.random() * 2.1,
      color: palette[Math.floor(Math.random() * palette.length)]
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Keep particle count balanced for smooth performance across screen sizes
    const targetCount = Math.min(55, Math.max(22, Math.floor((width * height) / 28000)));
    particles = Array.from({ length: targetCount }, createParticle);
  }

  function updateAndDraw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];

      // Subtle pointer repulsion on desktop
      if (pointer.x !== null && pointer.y !== null) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < pointer.radius) {
          const force = (pointer.radius - dist) / pointer.radius;
          p.x += (dx / dist) * force * 1.4;
          p.y += (dy / dist) * force * 1.4;
        }
      }

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      // Subtle violet links between nearby particles
      for (let j = i + 1; j < particles.length; j += 1) {
        const other = particles[j];
        const dx = p.x - other.x;
        const dy = p.y - other.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.16;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = `rgba(168, 85, 247, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    animationId = window.requestAnimationFrame(updateAndDraw);
  }

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener(
    "mousemove",
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    },
    { passive: true }
  );
  window.addEventListener("mouseleave", () => {
    pointer.x = null;
    pointer.y = null;
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && animationId) {
      window.cancelAnimationFrame(animationId);
      animationId = null;
    } else if (!document.hidden && !animationId) {
      animationId = window.requestAnimationFrame(updateAndDraw);
    }
  });

  resize();
  updateAndDraw();
})();
