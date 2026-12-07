/* entrada, scroll, contadores, cursor e botões magnéticos */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const go = () => document.body.classList.add("ready");
  addEventListener("load", () => setTimeout(go, reduce ? 0 : 1200)); setTimeout(go, 3500);

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; e.target.classList.add("in"); io.unobserve(e.target);
    e.target.querySelectorAll("[data-n]").forEach(count);
  }), { threshold: .2 });
  document.querySelectorAll(".rv").forEach(el => io.observe(el));

  function count(el) {
    const n = +el.dataset.n, s = el.dataset.s || "", t0 = performance.now();
    (function f(t) { const p = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(n * (1 - (1 - p) ** 3)) + s; if (p < 1) requestAnimationFrame(f); })(t0);
  }

  const top = document.querySelector(".top"), bar = document.getElementById("bar"); let last = 0;
  addEventListener("scroll", () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${y / h})`; top.classList.toggle("solid", y > 60); top.classList.toggle("hide", y > last && y > 300); last = y;
    const ht = document.querySelector(".hero-txt"); if (ht && !reduce && y < innerHeight) ht.style.transform = `translateY(${y * .18}px)`;
  }, { passive: true });

  if (matchMedia("(pointer:fine)").matches && !reduce) {
    const gl = document.getElementById("glow");
    addEventListener("pointermove", e => { gl.style.opacity = 1; gl.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; });
    document.addEventListener("pointermove", e => {
      const b = e.target.closest && e.target.closest(".mag"); document.querySelectorAll(".mag").forEach(m => { if (m !== b) m.style.transform = ""; });
      if (!b) return; const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
  }
  /* botões criados depois (modal) também ficam magnéticos */
  new MutationObserver(() => document.querySelectorAll(".sheet .btn:not(.mag)").forEach(b => b.classList.add("mag"))).observe(document.getElementById("sheet"), { childList: true });
})();
