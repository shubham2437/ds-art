"use client";

import { useEffect } from "react";

/* Client-side behaviour for the horizontal deck, header and reveal animations.
   It works on the server-rendered DOM by element id, as the original script did. */
export default function DeckBehaviour() {
  useEffect(() => {
    const $ = (id) => document.getElementById(id);
    const cleanups = [];
    const on = (target, type, fn, opts) => {
      target.addEventListener(type, fn, opts);
      cleanups.push(() => target.removeEventListener(type, fn, opts));
    };
    const lightboxOpen = () => !!$("lightbox") && $("lightbox").classList.contains("open");

    /* Mobile menu */
    const menuBtn = $("menuBtn");
    const navLinks = $("navLinks");
    const setMenuIcon = (open) => {
      menuBtn.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
    };
    on(menuBtn, "click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      setMenuIcon(open);
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      on(a, "click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        setMenuIcon(false);
      })
    );

    /* Header state on scroll (desktop state is handled by the deck below) */
    const nav = $("nav");
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
    on(window, "scroll", onScroll, { passive: true });
    onScroll();

    /* Reveal on scroll */
    const deck = $("deck");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { root: deck, threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    const stepsEl = $("steps");
    const stepObs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          stepsEl.classList.add("in");
          stepObs.disconnect();
        }
      },
      { root: deck, threshold: 0.3 }
    );
    stepObs.observe(stepsEl);
    cleanups.push(() => stepObs.disconnect());

    /* Horizontal deck */
    const slides = [...deck.querySelectorAll(".slide")];
    const dotsEl = $("deckDots");
    const progressEl = $("deckProgress");
    const names = {
      top: "Home",
      services: "Services",
      flow: "The journey",
      process: "How it works",
      work: "Our work",
      about: "About",
      contact: "Contact",
    };
    dotsEl.innerHTML = "";
    slides.forEach((s, i) => {
      const b = document.createElement("button");
      const label = names[s.id];
      b.setAttribute("aria-label", label);
      b.innerHTML = '<em>' + label + "</em>";
      b.style.setProperty("--a", -90 + i * (180 / (slides.length - 1)) + "deg");
      on(b, "click", () => goTo(i));
      dotsEl.appendChild(b);
    });

    const currentIndex = () => Math.round(deck.scrollLeft / deck.clientWidth);
    const goTo = (i) => {
      i = Math.max(0, Math.min(slides.length - 1, i));
      if (slides[i]) slides[i].scrollTop = 0; /* each section opens at its top */
      deck.scrollTo({ left: i * deck.clientWidth, behavior: "smooth" });
    };

    /* Sliding spotlight behind the header link for the current section */
    const navLinksEl = navLinks;
    navLinksEl.querySelectorAll(".nav-spot").forEach((n) => n.remove());
    const spot = document.createElement("span");
    spot.className = "nav-spot";
    navLinksEl.prepend(spot);
    cleanups.push(() => spot.remove());
    const navA = [...navLinksEl.querySelectorAll("a")];
    const activeLink = () =>
      navA.find((a) => a.getAttribute("href") === "#" + (slides[currentIndex()] || {}).id) || null;
    const moveSpot = (a) => {
      if (!a) {
        spot.style.opacity = 0;
        return;
      }
      spot.style.opacity = 1;
      spot.style.left = a.offsetLeft + "px";
      spot.style.width = a.offsetWidth + "px";
    };
    navA.forEach((a) => {
      on(a, "mouseenter", () => moveSpot(a));
      on(a, "mouseleave", () => moveSpot(activeLink()));
    });
    on(navLinksEl, "mouseleave", () => moveSpot(activeLink()));

    const updateDeck = () => {
      const max = deck.scrollWidth - deck.clientWidth;
      progressEl.style.transform = "scaleX(" + (max > 0 ? deck.scrollLeft / max : 0) + ")";
      const idx = currentIndex();
      [...dotsEl.children].forEach((d, i) => d.classList.toggle("active", i === idx));
      nav.classList.toggle("scrolled", idx !== 0 && idx !== slides.length - 1);
      moveSpot(activeLink());
    };
    on(deck, "scroll", updateDeck, { passive: true });

    /* Phones: vertical swipes only scroll inside the section (never switch).
       A clear sideways swipe moves to the previous/next section. */
    const phoneMQ = window.matchMedia("(max-width: 760px)");
    let tStartX = null;
    let tStartY = null;
    let tSwitchLock = false;
    let tLockTimer = null;
    on(document, "touchstart", (e) => {
      tStartX = e.touches[0].clientX;
      tStartY = e.touches[0].clientY;
    }, { passive: true });
    on(document, "touchend", (e) => {
      if (!phoneMQ.matches || tStartX === null || tSwitchLock || lightboxOpen()) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - tStartX;
      const dy = t.clientY - tStartY;
      tStartX = null;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      goTo(currentIndex() + (dx < 0 ? 1 : -1));
      tSwitchLock = true;
      tLockTimer = setTimeout(() => { tSwitchLock = false; }, 600);
    }, { passive: true });
    cleanups.push(() => clearTimeout(tLockTimer));
    on(window, "resize", updateDeck);

    /* Desktop: every section fits the screen, so vertical wheel / trackpad moves to the next or previous section */
    let wheelAccum = 0;
    let wheelLocked = false;
    let lockTimer = null;
    on(
      document,
      "wheel",
      (e) => {
        if (lightboxOpen()) return;
        const vertical = Math.abs(e.deltaY) >= Math.abs(e.deltaX);
        /* Phone-width screens: vertical scroll stays native (scrolls the section); only sideways scroll switches sections */
        if (phoneMQ.matches && vertical) return;
        /* Desktop: let a tall section scroll itself first; move to the next section only at its edges */
        if (vertical) {
          const cur = slides[currentIndex()];
          if (cur && cur.scrollHeight > cur.clientHeight + 1) {
            const atTop = cur.scrollTop <= 1;
            const atBottom = cur.scrollTop + cur.clientHeight >= cur.scrollHeight - 1;
            if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
              cur.scrollTop += e.deltaY;
              e.preventDefault();
              return;
            }
          }
        }
        e.preventDefault();
        if (wheelLocked) return;
        wheelAccum += vertical ? e.deltaY : e.deltaX;
        if (Math.abs(wheelAccum) < 30) return;
        goTo(currentIndex() + (wheelAccum > 0 ? 1 : -1));
        wheelAccum = 0;
        wheelLocked = true;
        lockTimer = setTimeout(() => {
          wheelLocked = false;
        }, 800);
      },
      { passive: false }
    );
    cleanups.push(() => clearTimeout(lockTimer));

    on(document, "keydown", (e) => {
      if (lightboxOpen() || /input|textarea|select/i.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") goTo(currentIndex() + 1);
      if (e.key === "ArrowLeft") goTo(currentIndex() - 1);
    });

    /* In-page links slide the deck instead of jumping */
    document.querySelectorAll('a[href^="#"]').forEach((a) =>
      on(a, "click", (e) => {
        const t = document.getElementById(a.getAttribute("href").slice(1));
        if (!t || !t.classList.contains("slide")) return;
        /* Phones stack the sections vertically, so let the browser scroll to the section */
        if (phoneMQ.matches) return;
        e.preventDefault();
        goTo(slides.indexOf(t));
      })
    );

    updateDeck();

    /* Respect reduced motion: stop the travelling particles */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("svg").forEach((s) => s.pauseAnimations && s.pauseAnimations());
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
