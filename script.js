const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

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
