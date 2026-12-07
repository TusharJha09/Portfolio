const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
      menuButton.focus();
    }
  });
}

const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");
const projectCount = document.querySelector("#project-count");

projectFilters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    projectFilters.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      const isVisible = filter === "all" || card.dataset.category === filter;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (window.ScrollTrigger) ScrollTrigger.refresh();
    if (projectCount) {
      projectCount.textContent = `Showing ${visibleCount} project${visibleCount === 1 ? "" : "s"}`;
    }
  });
});

if (window.matchMedia("(pointer:fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".hero-art, .project-card").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const bounds = element.getBoundingClientRect();
      element.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
      element.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
    });
  });
}

const progressBar = document.querySelector("#scroll-progress");
let progressFrame = 0;

if (progressBar) {
  const updateProgress = () => {
    progressFrame = 0;
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    progressBar.style.transform = `scaleX(${progress})`;
  };

  window.addEventListener("scroll", () => {
    if (!progressFrame) progressFrame = window.requestAnimationFrame(updateProgress);
  }, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();
}

const emailButton = document.querySelector("#copy-email");
const copyStatus = document.querySelector("#copy-status");

if (emailButton && copyStatus) {
  emailButton.addEventListener("click", async () => {
    const email = emailButton.dataset.email;
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      copyStatus.textContent = `Clipboard unavailable. Email: ${email}`;
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      copyStatus.textContent = "Email copied to clipboard.";
    } catch (error) {
      copyStatus.textContent = `Couldn't copy automatically. Email: ${email}`;
    }
  });
}

const printButton = document.querySelector("[data-print-resume]");
if (printButton) printButton.addEventListener("click", () => window.print());

document.querySelectorAll(".project-details").forEach((details) => {
  details.addEventListener("toggle", () => {
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
});

const sectionLinks = document.querySelectorAll('.primary-nav a[href^="#"]');
if ("IntersectionObserver" in window && sectionLinks.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${entry.target.id}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-20% 0px -70% 0px" });

  sectionLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section) sectionObserver.observe(section);
  });
}

if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("js-ready");

  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
  intro
    .fromTo(".hero-copy > *", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 })
    .fromTo(".hero-art", { y: 18, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.9 }, "-=0.55");

  gsap.utils.toArray(".section-label, .about-grid > *, .metric, .section-heading > *, .skill-card, .timeline-item, .project-card, .education-card, .contact > *:not(.contact-glow)").forEach((element) => {
    gsap.fromTo(element, { y: 22, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 0.65,
      ease: "power2.out",
      scrollTrigger: { trigger: element, start: "top 88%", once: true },
    });
  });

  gsap.to(".orbit-one", { rotation: 360, duration: 100, ease: "none", repeat: -1 });
  gsap.to(".orbit-two", { rotation: -360, duration: 75, ease: "none", repeat: -1 });
  gsap.to(".float-tag", { y: -7, duration: 2.2, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.35 });
}
