const AUTOPLAY_MS = 6000;

export function initSlider() {
  const root = document.querySelector("[data-slider]");

  if (!root) {
    return;
  }

  const track = root.querySelector("[data-slider-track]");
  const slides = track ? Array.from(track.children) : [];
  const prevBtn = root.querySelector("[data-slider-prev]");
  const nextBtn = root.querySelector("[data-slider-next]");
  const dotsWrap = root.querySelector("[data-slider-dots]");

  if (!track || slides.length === 0 || !prevBtn || !nextBtn || !dotsWrap) {
    return;
  }

  let index = 0;
  let timerId = null;

  // Chấm chỉ dẫn sinh bằng JS từ số slide thật, không viết cứng trong HTML.
  const dots = slides.map((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Đến cảm nhận ${i + 1}`);
    dot.addEventListener("click", () => {
      go(i);
      restart();
    });
    dotsWrap.appendChild(dot);
    return dot;
  });

  function render() {
    track.style.transform = `translateX(-${index * 100}%)`;

    slides.forEach((slide, i) => {
      // inert trên slide đang ẩn: không có nó, Tab sẽ rơi vào những slide
      // vô hình nằm ngoài khung nhìn.
      slide.toggleAttribute("inert", i !== index);
    });

    dots.forEach((dot, i) => {
      const active = i === index;
      dot.setAttribute("aria-selected", String(active));
      dot.classList.toggle("is-active", active);
    });
  }

  function go(next) {
    index = (next + slides.length) % slides.length; // vòng tròn cả hai chiều
    render();
  }

  function stop() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function start() {
    stop(); // luôn clear trước khi đặt cái mới

    if (
      slides.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    timerId = window.setInterval(() => go(index + 1), AUTOPLAY_MS);
  }

  function restart() {
    stop();
    start();
  }

  prevBtn.addEventListener("click", () => {
    go(index - 1);
    restart();
  });

  nextBtn.addEventListener("click", () => {
    go(index + 1);
    restart();
  });

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop); // ai đó đang dùng bàn phím
  root.addEventListener("focusout", start);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  render();
  start();
}
