import { useEffect } from "react";

export function useSiteInteractions() {
  useEffect(() => {
    const listeners = [];
    const observers = [];
    const listen = (target, eventName, handler, options) => {
      target.addEventListener(eventName, handler, options);
      listeners.push(() => target.removeEventListener(eventName, handler, options));
    };

    document.documentElement.classList.add("js-enabled");

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const siteHeader = document.querySelector(".site-header");
    const progressBar = document.querySelector("#reading-progress-bar");
    const yearElement = document.querySelector("#current-year");
    const hero = document.querySelector(".hero");

    function closeMenu({ restoreFocus = false } = {}) {
      if (!menuToggle || !navLinks) return;

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
      navLinks.classList.remove("is-open");

      if (restoreFocus) menuToggle.focus();
    }

    if (menuToggle && navLinks) {
      listen(menuToggle, "click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
        navLinks.classList.toggle("is-open", !isOpen);
      });

      listen(navLinks, "click", (event) => {
        if (event.target instanceof Element && event.target.closest("a")) closeMenu();
      });

      listen(document, "keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
          closeMenu({ restoreFocus: true });
        }
      });

      listen(document, "click", (event) => {
        if (
          event.target instanceof Node &&
          !menuToggle.contains(event.target) &&
          !navLinks.contains(event.target)
        ) {
          closeMenu();
        }
      });

      listen(window.matchMedia("(min-width: 761px)"), "change", (event) => {
        if (event.matches) closeMenu();
      });
    }

    if (yearElement) {
      yearElement.textContent = String(new Date().getFullYear());
    }

    function updateScrollState() {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

      if (progressBar) progressBar.style.transform = `scaleX(${Math.min(progress, 100) / 100})`;
      if (siteHeader) siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    let scrollUpdateScheduled = false;
    let scrollFrame = 0;
    function scheduleScrollUpdate() {
      if (scrollUpdateScheduled) return;
      scrollUpdateScheduled = true;

      scrollFrame = requestAnimationFrame(() => {
        updateScrollState();
        scrollUpdateScheduled = false;
      });
    }

    updateScrollState();
    listen(window, "scroll", scheduleScrollUpdate, { passive: true });
    listen(window, "resize", scheduleScrollUpdate, { passive: true });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const pointerEffectsEnabled = finePointer && !reducedMotion.matches;
    let pointerFrame = 0;
    let cursorFrame = 0;

    if (hero && pointerEffectsEnabled) {
      const heroVisual = hero.querySelector(".hero-visual");

      listen(hero, "pointermove", (event) => {
        if (event.pointerType !== "mouse" || reducedMotion.matches) return;
        cancelAnimationFrame(pointerFrame);

        pointerFrame = requestAnimationFrame(() => {
          const bounds = hero.getBoundingClientRect();
          const x = ((event.clientX - bounds.left) / bounds.width) * 100;
          const y = ((event.clientY - bounds.top) / bounds.height) * 100;
          hero.style.setProperty("--pointer-x", `${x}%`);
          hero.style.setProperty("--pointer-y", `${y}%`);
          hero.classList.add("has-pointer");

          if (heroVisual) {
            const visualBounds = heroVisual.getBoundingClientRect();
            const visualX = Math.max(
              -1,
              Math.min(1, ((event.clientX - visualBounds.left) / visualBounds.width - 0.5) * 2)
            );
            const visualY = Math.max(
              -1,
              Math.min(1, ((event.clientY - visualBounds.top) / visualBounds.height - 0.5) * 2)
            );

            heroVisual.style.setProperty("--portrait-x", `${visualX * 7}px`);
            heroVisual.style.setProperty("--portrait-y", `${visualY * -7}px`);
            heroVisual.style.setProperty("--orbit-x", `${visualX * -5}px`);
            heroVisual.style.setProperty("--orbit-y", `${visualY * 5}px`);
            hero.style.setProperty("--scene-x", `${visualX * -11}px`);
            hero.style.setProperty("--scene-y", `${visualY * 11}px`);
          }
        });
      }, { passive: true });

      listen(hero, "pointerleave", () => {
        hero.classList.remove("has-pointer");
        if (heroVisual) {
          heroVisual.style.setProperty("--portrait-x", "0px");
          heroVisual.style.setProperty("--portrait-y", "0px");
          heroVisual.style.setProperty("--orbit-x", "0px");
          heroVisual.style.setProperty("--orbit-y", "0px");
        }
        hero.style.setProperty("--scene-x", "0px");
        hero.style.setProperty("--scene-y", "0px");
      }, { passive: true });
    }

    const cursorOrb = document.querySelector(".cursor-orb");

    if (cursorOrb && pointerEffectsEnabled) {
      listen(document, "pointermove", (event) => {
        if (event.pointerType !== "mouse" || reducedMotion.matches) return;
        cancelAnimationFrame(cursorFrame);

        cursorFrame = requestAnimationFrame(() => {
          cursorOrb.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
          const target = event.target instanceof Element ? event.target.closest("a, button, summary") : null;
          document.body.classList.toggle("cursor-on-interactive", Boolean(target));
        });
      }, { passive: true });

      listen(document, "pointerout", (event) => {
        if (event.relatedTarget === null) document.body.classList.remove("cursor-on-interactive");
      });

      listen(window, "blur", () => {
        document.body.classList.remove("cursor-on-interactive");
      });
    }

    if (pointerEffectsEnabled) {
      document.querySelectorAll("[data-magnetic]").forEach((target) => {
        const resetMagnet = () => {
          target.style.setProperty("--magnet-x", "0px");
          target.style.setProperty("--magnet-y", "0px");
        };

        listen(target, "pointermove", (event) => {
          if (event.pointerType !== "mouse" || reducedMotion.matches) return;
          const bounds = target.getBoundingClientRect();
          const x = (event.clientX - (bounds.left + bounds.width / 2)) * 0.14;
          const y = (event.clientY - (bounds.top + bounds.height / 2)) * 0.14;

          target.style.setProperty("--magnet-x", `${Math.max(-8, Math.min(8, x))}px`);
          target.style.setProperty("--magnet-y", `${Math.max(-7, Math.min(7, y))}px`);
        }, { passive: true });

        listen(target, "pointerleave", resetMagnet, { passive: true });
        listen(target, "blur", resetMagnet);
      });

      document.querySelectorAll("[data-tilt]").forEach((target) => {
        const resetTilt = () => {
          target.style.setProperty("--tilt-x", "0deg");
          target.style.setProperty("--tilt-y", "0deg");
          target.style.setProperty("--shine-x", "50%");
          target.style.setProperty("--shine-y", "50%");
          target.style.setProperty("--depth-x", "0px");
          target.style.setProperty("--depth-y", "0px");
          target.style.setProperty("--copy-x", "0px");
          target.style.setProperty("--copy-y", "0px");
          target.style.setProperty("--graphic-x", "0px");
          target.style.setProperty("--graphic-y", "0px");
        };

        listen(target, "pointermove", (event) => {
          if (event.pointerType !== "mouse" || reducedMotion.matches) return;
          const bounds = target.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = (event.clientY - bounds.top) / bounds.height;
          const normalizedX = (x - 0.5) * 2;
          const normalizedY = (y - 0.5) * 2;

          target.style.setProperty("--tilt-x", `${normalizedX * 3.5}deg`);
          target.style.setProperty("--tilt-y", `${normalizedY * -3}deg`);
          target.style.setProperty("--shine-x", `${x * 100}%`);
          target.style.setProperty("--shine-y", `${y * 100}%`);
          target.style.setProperty("--depth-x", `${normalizedX * -5}px`);
          target.style.setProperty("--depth-y", `${normalizedY * -4}px`);
          target.style.setProperty("--copy-x", `${normalizedX * -2}px`);
          target.style.setProperty("--copy-y", `${normalizedY * -2}px`);
          target.style.setProperty("--graphic-x", `${normalizedX * 5}px`);
          target.style.setProperty("--graphic-y", `${normalizedY * 4}px`);
        }, { passive: true });

        listen(target, "pointerleave", resetTilt, { passive: true });
      });
    }

    const navSections = Array.from(document.querySelectorAll(".nav-links a[href^='#']"))
      .map((link) => ({ link, section: document.querySelector(link.hash) }))
      .filter(({ section }) => section);

    if ("IntersectionObserver" in window && navSections.length > 0) {
      const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navSections.forEach(({ link, section }) => {
            if (section === entry.target) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      }, {
        rootMargin: "-34% 0px -58% 0px",
        threshold: 0,
      });

      navSections.forEach(({ section }) => sectionObserver.observe(section));
      observers.push(sectionObserver);
    }

    if (!reducedMotion.matches && "IntersectionObserver" in window) {
      const revealTargets = document.querySelectorAll("[data-reveal]");
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, {
        rootMargin: "0px 0px -32px 0px",
        threshold: 0.1,
      });

      revealTargets.forEach((target) => revealObserver.observe(target));
      document.documentElement.classList.add("motion-ready");
      observers.push(revealObserver);
    }

    const memoryDeck = document.querySelector("[data-memory-deck]");

    if (memoryDeck instanceof HTMLButtonElement) {
      const memoryStack = memoryDeck.querySelector(".memory-stack");
      const memoryCards = Array.from(memoryDeck.querySelectorAll("[data-memory-card]"));
      let isAnimating = false;
      let photoNumber = 0;

      function updateMemoryDeck() {
        memoryCards.forEach((card, depth) => {
          card.dataset.depth = String(depth);
          card.setAttribute("aria-hidden", String(depth !== 0));
        });

        const currentCard = memoryCards[0];
        if (currentCard) {
          memoryDeck.setAttribute(
            "aria-label",
            `Foto ${photoNumber + 1} de ${memoryCards.length}: ${currentCard.dataset.description}. Ative para ver a próxima foto.`
          );
        }
      }

      function finishMemoryTurn(leavingCard) {
        leavingCard.classList.add("is-recycling");
        leavingCard.classList.remove("is-leaving");
        const firstCard = memoryCards.shift();
        if (firstCard) memoryCards.push(firstCard);
        photoNumber = (photoNumber + 1) % memoryCards.length;
        memoryStack.append(leavingCard);
        updateMemoryDeck();
        void leavingCard.offsetWidth;
        leavingCard.classList.remove("is-recycling");
        memoryDeck.classList.remove("is-animating");
        isAnimating = false;
      }

      if (memoryStack && memoryCards.length > 1) {
        updateMemoryDeck();

        listen(memoryDeck, "click", () => {
          if (isAnimating) return;

          const leavingCard = memoryCards[0];
          isAnimating = true;
          memoryDeck.classList.add("is-animating");
          leavingCard.classList.add("is-leaving");

          if (reducedMotion.matches) {
            finishMemoryTurn(leavingCard);
            return;
          }

          const onTransitionEnd = (event) => {
            if (event.target !== leavingCard || event.propertyName !== "transform") return;
            leavingCard.removeEventListener("transitionend", onTransitionEnd);
            finishMemoryTurn(leavingCard);
          };

          listen(leavingCard, "transitionend", onTransitionEnd);
        });
      }
    }

    return () => {
      listeners.reverse().forEach((removeListener) => removeListener());
      observers.forEach((observer) => observer.disconnect());
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(pointerFrame);
      cancelAnimationFrame(cursorFrame);
      document.documentElement.classList.remove("js-enabled", "motion-ready");
      document.body.classList.remove("cursor-on-interactive");
    };
  }, []);
}
