// ===== Yaha afno link/file haru rakhnus. Khali chhodeko button website ma dekhinna. =====
const LINKS = {
  email: "",          // e.g. "yourname@gmail.com"
  linkedin: "https://www.linkedin.com/in/samikshya-kshetri/",
  resume: "",         // e.g. "assets/Samikshya-Kshetri-Resume.pdf"
  signupRepo: "",     // signup_automation repo ko full link
  signupVideo: "",    // e.g. "assets/signup-demo.mp4" or YouTube link
  bazaarRepo: "",
  bazaarVideo: "",
  airtubeRepo: "",
  airtubeVideo: "",
  testPlan: "",       // e.g. "assets/test-plan.pdf"
  bugReport: "",      // e.g. "assets/bug-report.pdf"
  postman: ""         // e.g. "assets/postman-collection.json"
};

document.querySelectorAll("[data-link]").forEach((el) => {
  const key = el.dataset.link;
  const value = LINKS[key];
  if (!value) return;
  el.href = key === "email" ? `mailto:${value}` : value;
  el.hidden = false;
});

// QA section: kunai file bhaye matra dekhaune
if (LINKS.testPlan || LINKS.bugReport || LINKS.postman) {
  document.querySelector('[data-section="qa"]').hidden = false;
}

// Contact form: email rakhepachi matra, visitor ko email app kholchha
const form = document.getElementById("contactForm");
if (LINKS.email) form.hidden = false;
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
  const body = encodeURIComponent(data.get("message"));
  window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`;
});

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav nav");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
};
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// Scroll reveal animation
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

document.getElementById("year").textContent = new Date().getFullYear();
