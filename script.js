/* Echo Pink Intelligence — personal site JS */
(function () {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  window.EPI = window.EPI || {};
  window.EPI.handleForm = function (e) {
    e.preventDefault();
    const status = document.getElementById("formStatus");
    if (status) {
      status.textContent = "Form captured locally (demo). Connect to Formspree/Google Forms or your backend.";
    }
    return false;
  };
})();