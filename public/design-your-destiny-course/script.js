const COURSE_CONFIG = {
  enrolUrl: "https://sciencedivine.graphy.com/courses/Design-Your-Destiny-64c8a36ee4b0c6967057c84d"
};

// Keep one FAQ open at a time; curriculum modules can remain independently expanded.
document.querySelectorAll(".faq-accordion details").forEach(item => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll(".faq-accordion details").forEach(other => {
      if (other !== item) other.open = false;
    });
  });
});

document.querySelectorAll("[data-enrol-link], .hero-actions .button-primary").forEach(link => {
  if (COURSE_CONFIG.enrolUrl) {
    link.href = COURSE_CONFIG.enrolUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});
