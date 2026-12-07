const COURSE_CONFIG = {
  enrolUrl: "https://sciencedivine.graphy.com/courses/Design-Your-Destiny-64c8a36ee4b0c6967057c84d"
};

document.querySelectorAll(".faqs details").forEach(d => {
  d.addEventListener("toggle", () => {
    if (!d.open) return;
    document.querySelectorAll(".faqs details").forEach(x => {
      if (x !== d) x.open = false;
    });
  });
});

document.querySelectorAll("[data-enrol], .hero .primary").forEach(a => {
  if (COURSE_CONFIG.enrolUrl) {
    a.href = COURSE_CONFIG.enrolUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
});
