document.addEventListener("DOMContentLoaded", () => {
  // 1. Floating Pill Navbar Morph on Scroll
  const navbar = document.querySelector(".glass-navbar");
  if (navbar) {
    window.addEventListener(
      "scroll",
      () => navbar.classList.toggle("scrolled", window.scrollY > 24),
      { passive: true }
    );
  }

  // 2. Cursor-Tracking Specular Light Reflection
  document.querySelectorAll(".glass-panel").forEach((panel) => {
    panel.addEventListener("mousemove", (e) => {
      const rect = panel.getBoundingClientRect();
      panel.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      panel.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // 3. Staggered Scroll-Triggered Reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${(i % 4) * 75}ms`;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document
    .querySelectorAll(".reveal-on-scroll")
    .forEach((el) => observer.observe(el));
});