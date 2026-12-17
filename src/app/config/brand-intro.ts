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

  const hold = 900;
  const flight = 820;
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

          const translate = "translate3d(" + (to.left - from.left) + "px," + (to.top - from.top) + "px,0)";
          const scale = "scale(" + (to.width / from.width) + "," + (to.height / from.height) + ")";
          animations.push(source.animate([{ transform: "none" }, { transform: translate + " " + scale }], timing));
        }

        const reveal = overlay.querySelector(".brand-intro-backdrop").animate([{ opacity: 1 }, { opacity: 0 }], timing);
        reveal.addEventListener("finish", finish, { once: true });
        animations.push(reveal);
      }, hold);
    });
  }

  const fallback = setTimeout(finish, 2250);
  root.setAttribute(attribute, "");
  observer = new MutationObserver(start);
  observer.observe(root, { childList: true, subtree: true });
  start();
  motion.addEventListener?.("change", finish);
  window.addEventListener("scroll", finish, { once: true, passive: true });
  document.addEventListener("focusin", finish, { once: true });
})();
`;
