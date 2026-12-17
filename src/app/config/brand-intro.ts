export const navbarBrandId = "prarika-navbar-brand";

// Set the first-paint state and start the transition without waiting for hydration.
export const brandIntroBootstrap = `
(() => {
  const root = document.documentElement;
  const attribute = "data-prarika-intro";
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  try {
    const key = "prarika:intro-seen";
    if (motion.matches || !Element.prototype.animate ||
        (location.hash && location.hash !== "#home") ||
        sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    return;
  }

  const hold = 960;
  const flight = 900;
  const animations = [];
  let timer;
  let frame;
  let observer;

  function finish() {
    root.removeAttribute(attribute);
    observer?.disconnect();
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    clearTimeout(fallback);
    for (const animation of animations) animation.cancel();
    motion.removeEventListener?.("change", finish);
    window.removeEventListener("scroll", finish);
    document.removeEventListener("focusin", finish);
  }

  function start() {
    const overlay = document.querySelector(".brand-intro");
    const navbar = document.getElementById("${navbarBrandId}");
    if (!overlay || !navbar) return;
    observer.disconnect();

    // Measure after the centered lockup has settled and use the current viewport.
    frame = requestAnimationFrame(() => {
      timer = setTimeout(() => {
        const timing = { duration: flight, easing: "cubic-bezier(.22, .72, .24, 1)", fill: "forwards" };
        for (const source of overlay.querySelectorAll("[data-brand-piece]")) {
          const target = navbar.querySelector('[data-brand-piece="' + source.dataset.brandPiece + '"]');
          if (!target) continue;
          const from = source.getBoundingClientRect();
          const to = target.getBoundingClientRect();
          if (!from.width || !from.height || !to.width || !to.height) continue;

          const scale = Math.min(to.width / from.width, to.height / from.height);
          const x = to.left - from.left + (to.width - from.width * scale) / 2;
          const y = to.top - from.top + (to.height - from.height * scale) / 2;
          const transform = "translate3d(" + x + "px," + y + "px,0) scale(" + scale + ")";
          animations.push(source.animate([
            { transform: "none", opacity: 1 },
            { transform, opacity: 0 },
          ], timing));
        }

        animations.push(navbar.animate([
          { opacity: 0, offset: 0 },
          { opacity: 0, offset: .73 },
          { opacity: 1, offset: 1 },
        ], { duration: flight, fill: "forwards" }));
        root.setAttribute(attribute, "handoff");
        const reveal = overlay.querySelector(".brand-intro-backdrop").animate([{ opacity: 1 }, { opacity: 0 }], timing);
        reveal.addEventListener("finish", finish, { once: true });
        animations.push(reveal);
      }, hold);
    });
  }

  const fallback = setTimeout(finish, hold + flight + 520);
  root.setAttribute(attribute, "");
  observer = new MutationObserver(start);
  observer.observe(root, { childList: true, subtree: true });
  start();
  motion.addEventListener?.("change", finish);
  window.addEventListener("scroll", finish, { once: true, passive: true });
  document.addEventListener("focusin", finish, { once: true });
})();
`;
