(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  };

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
    });
    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuButton.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 680) closeMenu();
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealTargets = document.querySelectorAll(
    ".section-heading, .journey-card, .audience-grid article, .connection-points article, .business-types span, .method-grid article, .founder-grid, .contact-inner"
  );

  if (!reduceMotion && "IntersectionObserver" in window) {
    revealTargets.forEach((element) => element.classList.add("reveal"));
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((element) => observer.observe(element));
  }
})();
  // Featured artwork gallery: preserves full portrait images and supports touch, arrows and dots.
  const gallery = document.querySelector(".artwork-frame");
  if (gallery) {
    const slides = [...gallery.querySelectorAll(".gallery-slide")];
    const dots = [...gallery.querySelectorAll(".gallery-dot")];
    const count = gallery.querySelector(".gallery-count");
    const previous = gallery.querySelector(".gallery-prev");
    const next = gallery.querySelector(".gallery-next");
    const viewport = gallery.querySelector(".gallery-window");
    let active = 0;
    let touchStartX = null;
    const show = (index) => {
      active = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("is-active", i === active));
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === active);
        dot.setAttribute("aria-pressed", String(i === active));
      });
      if (count) count.textContent = String(active + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    };
    previous?.addEventListener("click", () => show(active - 1));
    next?.addEventListener("click", () => show(active + 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => show(i)));
    viewport?.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") show(active - 1);
      if (event.key === "ArrowRight") show(active + 1);
    });
    viewport?.addEventListener("touchstart", (event) => { touchStartX = event.changedTouches[0].clientX; }, {passive:true});
    viewport?.addEventListener("touchend", (event) => {
      if (touchStartX === null) return;
      const delta = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 40) show(active + (delta < 0 ? 1 : -1));
      touchStartX = null;
    }, {passive:true});
  }

  // Load the official YouTube player only after the visitor presses Play.
  const musicButton = document.querySelector(".music-play");
  const musicPlayer = document.querySelector(".music-player");
  if (musicButton && musicPlayer) {
    musicButton.addEventListener("click", () => {
      if (!musicPlayer.querySelector("iframe")) {
        const player = document.createElement("iframe");
        player.src = "https://www.youtube-nocookie.com/embed/nTbMvm6CPxE?autoplay=1&rel=0";
        player.title = "Goodbye My Lover — YouTube music player";
        player.allow = "autoplay; encrypted-media; picture-in-picture; web-share";
        player.referrerPolicy = "strict-origin-when-cross-origin";
        player.allowFullscreen = true;
        musicPlayer.appendChild(player);
      }
      musicPlayer.hidden = false;
      musicButton.setAttribute("aria-label", "YouTube music player loaded");
    });
  }
