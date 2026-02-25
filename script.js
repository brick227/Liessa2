/* Flipbook navigation + page flip animations */
(function () {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const pages = Array.from(document.querySelectorAll(".page"));
  const total = pages.length;

  const pageNum = document.getElementById("pageNum");
  const pageTotal = document.getElementById("pageTotal");
  const pageLabel = document.getElementById("pageLabel");
  if (pageTotal) pageTotal.textContent = String(total);

  let current = 0;
  let busy = false;

  function setButtons() {
    document.querySelectorAll(".pbtn").forEach(btn => {
      const idx = Number(btn.dataset.goto);
      btn.classList.toggle("is-on", idx === current);
    });
  }

  function updatePager() {
    if (pageNum) pageNum.textContent = String(current + 1);
    const t = pages[current]?.dataset.title || "Page";
    if (pageLabel) pageLabel.textContent = t;
  }

  function showInitial() {
    pages.forEach((p, i) => {
      p.classList.toggle("is-active", i === current);
      p.classList.remove("is-flipping","is-next","flip-forward","flip-back");
    });
    setButtons();
    updatePager();
  }

  function flipTo(target) {
    if (busy) return;
    if (target < 0 || target >= total || target === current) return;

    busy = true;

    const from = current;
    const to = target;

    const forward = to > from;

    const outgoing = pages[from];
    const incoming = pages[to];

    // Prep classes
    incoming.classList.add("is-next");
    incoming.classList.remove("flip-forward","flip-back");

    outgoing.classList.add("is-flipping");
    outgoing.classList.remove("flip-forward","flip-back");

    // Force reflow so animation always triggers
    void outgoing.offsetWidth;

    // Animate
    outgoing.classList.add(forward ? "flip-forward" : "flip-back");

    // After animation: swap active page
    window.setTimeout(() => {
      pages.forEach(p => p.classList.remove("is-active","is-flipping","is-next","flip-forward","flip-back"));
      current = to;
      pages[current].classList.add("is-active");
      setButtons();
      updatePager();
      busy = false;
    }, 580);
  }

  // Prev/Next arrows
  document.querySelectorAll("[data-action='prev']").forEach(btn => {
    btn.addEventListener("click", () => flipTo(current - 1));
  });
  document.querySelectorAll("[data-action='next']").forEach(btn => {
    btn.addEventListener("click", () => flipTo(current + 1));
  });

  // Page buttons
  document.querySelectorAll(".pbtn").forEach(btn => {
    btn.addEventListener("click", () => flipTo(Number(btn.dataset.goto)));
  });

  // Inline jump links (CTA)
  document.querySelectorAll("[data-jump]").forEach(a => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const t = Number(a.dataset.jump);
      flipTo(t);
    });
  });

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") flipTo(current + 1);
    if (e.key === "ArrowLeft") flipTo(current - 1);
  });

  // Demo form handler
  window.EPI = window.EPI || {};
  window.EPI.handleForm = function (e) {
    e.preventDefault();
    const status = document.getElementById("formStatus");
    if (status) status.textContent = "Form captured locally (demo). Connect to Formspree/Google Forms or your backend.";
    return false;
  };

  showInitial();
})();