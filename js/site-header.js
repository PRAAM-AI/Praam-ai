(() => {
  const header = document.querySelector("header");
  if (!header) return;

  const homeHero = document.querySelector("section.hero");
  const pageIntro = document.querySelector(".page-intro");
  const contactHero = document.querySelector(".contact-mono .mono-hero");
  const band = homeHero || pageIntro || contactHero;
  // Light content inside the band (the contact form card) that the header must not sit over transparently.
  const lightInBand = document.querySelector(".contact-mono .mono-card");

  const nav = header.querySelector("nav");
  const mobileQuery = window.matchMedia("(max-width: 800px)");
  let menuOpen = false;

  const update = () => {
    const y = window.scrollY || 0;
    let threshold = band ? Math.max(120, band.offsetHeight * 0.55) : 40;
    if (lightInBand) {
      const lightTop = lightInBand.getBoundingClientRect().top + y - header.offsetHeight;
      threshold = Math.max(40, Math.min(threshold, lightTop));
    }
    // Keep the header solid while the mobile menu is open so the links stay readable.
    const solid = menuOpen || y > threshold;
    header.classList.toggle("is-light", solid);
    header.classList.toggle("is-solid", solid);
  };

  let toggle = null;

  const setMenu = (open) => {
    menuOpen = open;
    header.classList.toggle("menu-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    update();
  };

  if (nav) {
    nav.id = nav.id || "site-nav";
    toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "nav-toggle";
    toggle.setAttribute("aria-controls", nav.id);
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    toggle.innerHTML = '<span class="nav-toggle__bar" aria-hidden="true"></span>';
    header.appendChild(toggle);

    toggle.addEventListener("click", () => setMenu(!menuOpen));
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (menuOpen && !header.contains(event.target)) setMenu(false);
    });
    mobileQuery.addEventListener("change", (event) => {
      if (!event.matches && menuOpen) setMenu(false);
    });
  }

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
})();
