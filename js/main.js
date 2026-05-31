document.addEventListener("DOMContentLoaded", () => {
  initHamburger();
  initHeroSlider();
  initDenimScrollbar();
});

function initHamburger() {
  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("is-active");
    mobileMenu.classList.toggle("is-open");
    document.body.style.overflow = mobileMenu.classList.contains("is-open")
      ? "hidden"
      : "";
    hamburger.setAttribute(
      "aria-expanded",
      mobileMenu.classList.contains("is-open"),
    );
  });

  mobileMenu.querySelectorAll(".mobile-menu__link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("is-active");
      mobileMenu.classList.remove("is-open");
      document.body.style.overflow = "";
    });
  });
}

function initHeroSlider() {
  const slides = document.querySelectorAll(".hero__slide");
  const dots = document.querySelectorAll(".hero__dot");
  if (!slides.length) return;

  let current = 0;
  let interval = null;

  function goTo(index) {
    slides[current].style.display = "none";
    dots[current]?.classList.remove("is-active");

    current = (index + slides.length) % slides.length;

    slides[current].style.display = "flex";
    dots[current]?.classList.add("is-active");
  }

  slides.forEach((s, i) => {
    s.style.display = i === 0 ? "flex" : "none";
  });
  dots[0]?.classList.add("is-active");

  function startAutoplay() {
    interval = setInterval(() => goTo(current + 1), 4000);
  }

  function stopAutoplay() {
    clearInterval(interval);
  }

  startAutoplay();

  const heroSection = document.querySelector(".hero");
  heroSection?.addEventListener("mouseenter", stopAutoplay);
  heroSection?.addEventListener("mouseleave", startAutoplay);

  // Dot click
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      stopAutoplay();
      goTo(i);
      startAutoplay();
    });
  });
}

function initDenimScrollbar() {
  const slider = document.querySelector(".denim__product-list");
  const scrollbar = document.querySelector(".denim__scrollbar"); // Thanh xám (Track)
  const scrollbarThumb = document.querySelector(".denim__scrollbar-progress"); // Thanh đen (Thumb)

  if (!slider || !scrollbarThumb || !scrollbar) return;

  const updateScrollbar = () => {
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    if (maxScroll <= 0) {
      scrollbarThumb.style.display = "none";
      return;
    } else {
      scrollbarThumb.style.display = "block";
    }

    const scrollPercentage = slider.scrollLeft / maxScroll;
    const maxThumbMove = scrollbar.clientWidth - scrollbarThumb.clientWidth;
    const moveX = scrollPercentage * maxThumbMove;

    scrollbarThumb.style.transform = `translateX(${moveX}px)`;
  };

  updateScrollbar();
  slider.addEventListener("scroll", updateScrollbar);
  window.addEventListener("resize", updateScrollbar);

  let isDragging = false;
  let startX;
  let scrollLeftPos;

  scrollbarThumb.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.clientX;
    scrollLeftPos = slider.scrollLeft;

    scrollbarThumb.style.cursor = "grabbing";
    document.body.style.userSelect = "none";
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    const deltaX = e.clientX - startX;

    const maxThumbMove = scrollbar.clientWidth - scrollbarThumb.clientWidth;
    const moveRatio = deltaX / maxThumbMove;

    const maxScroll = slider.scrollWidth - slider.clientWidth;
    slider.scrollLeft = scrollLeftPos + moveRatio * maxScroll;
  });

  window.addEventListener("mouseup", () => {
    isDragging = false;
    scrollbarThumb.style.cursor = "grab";
    document.body.style.userSelect = "";
  });

  scrollbarThumb.style.cursor = "grab";
}
