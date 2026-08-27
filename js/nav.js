const DESKTOP_QUERY = "(min-width: 1024px)";

export function initNav() {
  const header = document.querySelector("header");
  const toggle = document.querySelector('[aria-controls="nav-mobile"]');
  const menu = document.getElementById("nav-mobile");

  if (!header || !toggle || !menu) {
    return;
  }

  const menuIcon = toggle.querySelector('[data-icon="menu"]');
  const closeIcon = toggle.querySelector('[data-icon="close"]');

  const setOpen = (open) => {
    menu.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    document.body.classList.toggle("overflow-hidden", open);
    menuIcon?.classList.toggle("hidden", open);
    closeIcon?.classList.toggle("hidden", !open);
  };

  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

  toggle.addEventListener("click", () => {
    setOpen(!isOpen());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) {
      return;
    }

    setOpen(false);
    toggle.focus();
  });

  document.addEventListener("click", (event) => {
    if (!isOpen() || !(event.target instanceof Element)) {
      return;
    }

    if (!event.target.closest("header")) {
      setOpen(false);
    }
  });

  menu.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setOpen(false);
    }
  });

  const desktopQuery = window.matchMedia(DESKTOP_QUERY);

  desktopQuery.addEventListener("change", (event) => {
    if (event.matches) {
      setOpen(false);
    }
  });
}

export function initHeaderOnScroll() {
  const header = document.querySelector("header");
  const sentinel = document.getElementById("nav-sentinel");

  if (!header || !sentinel) {
    return;
  }

  const observer = new IntersectionObserver(([entry]) => {
    const scrolled = !entry.isIntersecting;

    header.classList.toggle("shadow-sm", scrolled);
    header.classList.toggle("is-scrolled", scrolled);
  });

  observer.observe(sentinel);
}

export function initToTop() {
  const btn = document.getElementById("nut-len-dau");
  const sentinel = document.getElementById("nav-sentinel");
  const main = document.getElementById("main");

  if (!btn || !sentinel) {
    return;
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      btn.classList.toggle("is-visible", !entry.isIntersecting);
    },
    { rootMargin: "400px 0px 0px 0px" }
  );

  observer.observe(sentinel);

  btn.addEventListener("click", () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });

    main?.focus({ preventScroll: true });
  });
}