// Progressive enhancement only — the page is fully readable with this disabled.
(function () {
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var steps = document.querySelectorAll(".tl-step, .foundation-card, .req-box, .salary-box");

  if (prefersReduced || !("IntersectionObserver" in window)) {
    return;
  }

  steps.forEach(function (el) {
    el.style.opacity = "0";
    el.style.transform = "translateY(14px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  steps.forEach(function (el) {
    observer.observe(el);
  });
})();
