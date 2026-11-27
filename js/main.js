const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const siteHeader = document.querySelector(".site-header");

document.documentElement.classList.add("js-enabled");

function closeMenu({ restoreFocus = false } = {}) {
  if (!menuToggle || !navLinks) return;

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  navLinks.classList.remove("is-open");

  if (restoreFocus) menuToggle.focus();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu({ restoreFocus: true });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu({ restoreFocus: true });
    }
  });

  document.addEventListener("click", (event) => {
    if (
      event.target instanceof Node &&
      !menuToggle.contains(event.target) &&
      !navLinks.contains(event.target)
    ) {
      closeMenu();
    }
  });

  window.matchMedia("(min-width: 701px)").addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });
}

if (siteHeader) {
  const updateHeader = () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

requestAnimationFrame(() => {
  document.documentElement.classList.add("hero-is-ready");
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const revealSelectors = [
    "#sobre .section-intro",
    "#sobre .about-copy",
    "#posso-fazer .section-heading",
    ".service-list > .service-item",
    "#tecnologias .section-heading",
    ".tech-list > li",
    "#projetos .section-heading",
    ".project-list > .project-item",
    ".projects-footnote",
    "#jornada .section-intro",
    "#jornada .journey-content",
    ".journey-steps > .journey-step",
    ".conversation-copy",
    ".conversation-button",
    "#contato .contact-inner > .eyebrow",
    "#contato .contact-inner > h2",
    "#contato .contact-inner > p",
    ".contact-links > li",
  ];
  const revealTargets = document.querySelectorAll(revealSelectors.join(", "));
  const staggeredTargets = document.querySelectorAll([
    ".service-list > .service-item",
    ".tech-list > li",
    ".project-list > .project-item",
    ".journey-steps > .journey-step",
    ".contact-links > li",
  ].join(", "));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-revealed");
      observer.unobserve(entry.target);
    });
  }, {
    rootMargin: "0px 0px -36px 0px",
    threshold: 0.12,
  });

  staggeredTargets.forEach((target, index) => {
    target.style.setProperty("--reveal-delay", `${Math.min(index * 45, 180)}ms`);
  });

  document.documentElement.classList.add("reveal-ready");
  revealTargets.forEach((target) => {
    target.classList.add("reveal-pending");
    revealObserver.observe(target);
  });
}

const yearElement = document.querySelector("#current-year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}
