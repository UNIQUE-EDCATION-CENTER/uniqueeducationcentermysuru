
/* ==========================================================
   UNIQUE EDUCATION CENTER
   MASTER JAVASCRIPT
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ================= PRELOADER ================= */

  const preloader = document.getElementById("preloader");

  function hidePreloader() {
    if (preloader) {
      preloader.classList.add("hide");
    }
  }

  window.addEventListener("load", hidePreloader);

  // Prevent preloader from getting stuck
  setTimeout(hidePreloader, 2500);


  /* ================= NAVBAR ================= */

  const navbar = document.getElementById("navbar");

  function updateNavbar() {
    if (!navbar) return;

    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  updateNavbar();


  /* ================= MOBILE MENU ================= */

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.remove("active");
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
  }

  function openMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.add("active");
    navLinks.classList.add("open");
    document.body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");
  }

  if (menuToggle && navLinks) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.contains("open");

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close after clicking navigation
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Close when clicking outside
    document.addEventListener("click", event => {
      if (
        navLinks.classList.contains("open") &&
        !navbar.contains(event.target)
      ) {
        closeMenu();
      }
    });

    // Close with Escape
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // Close if resized to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 850) {
        closeMenu();
      }
    });

  }


  /* ================= ACTIVE NAV LINK ================= */

  const currentPage = window.location.pathname
    .split("/")
    .pop()
    .toLowerCase();

  document.querySelectorAll(".nav-link").forEach(link => {

    const linkPage = link
      .getAttribute("href")
      ?.split("/")
      .pop()
      .toLowerCase();

    link.classList.remove("active");

    if (
      linkPage === currentPage ||
      (currentPage === "" && linkPage === "index.html")
    ) {
      link.classList.add("active");
    }

  });


  /* ================= SCROLL TO TOP ================= */

  const scrollTopBtn = document.getElementById("scrollTopBtn");

  function updateScrollTop() {
    if (!scrollTopBtn) return;

    if (window.scrollY > 450) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }


  /* ================= SCROLL REVEALS ================= */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("reveal-visible");

          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("reveal-visible");
    });

  }


  /* ================= HERO 3D TILT ================= */

  const heroCore = document.getElementById("heroCore");
  const heroVisual = document.querySelector(".hero-visual");

  const supportsHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (heroCore && heroVisual && supportsHover) {

    heroVisual.addEventListener("mousemove", event => {

      const rect = heroVisual.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      heroCore.style.animation = "none";

      heroCore.style.transform =
        `translate(-50%, -50%) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    heroVisual.addEventListener("mouseleave", () => {

      heroCore.style.transform =
        "translate(-50%, -50%) rotateX(0deg) rotateY(0deg)";

      heroCore.style.animation = "";

    });

  }


  /* ================= IMAGE ERROR HANDLING ================= */

  document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", () => {

      img.style.background = "linear-gradient(135deg, #101b30, #172642)";
      img.style.objectFit = "contain";

      console.warn("Image not found:", img.getAttribute("src"));

    });

  });


  /* ================= DYNAMIC YEAR ================= */

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  /* ================= SMOOTH ANCHORS ================= */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", event => {

      const targetID = anchor.getAttribute("href");

      if (!targetID || targetID === "#") return;

      const target = document.querySelector(targetID);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });


  /* ================= SCROLL EVENT ================= */

  let scrollTicking = false;

  window.addEventListener("scroll", () => {

    if (!scrollTicking) {

      window.requestAnimationFrame(() => {

        updateNavbar();
        updateScrollTop();

        scrollTicking = false;

      });

      scrollTicking = true;

    }

  }, { passive: true });


  /* ================= COUNTERS ================= */

  const counters = document.querySelectorAll("[data-count]");

  if (counters.length && "IntersectionObserver" in window) {

    const counterObserver = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.count);

        if (Number.isNaN(target)) {
          observer.unobserve(counter);
          return;
        }

        const duration = 1200;
        const startTime = performance.now();

        function animateCounter(currentTime) {

          const progress = Math.min(
            (currentTime - startTime) / duration,
            1
          );

          const easedProgress =
            1 - Math.pow(1 - progress, 3);

          counter.textContent = Math.floor(
            target * easedProgress
          );

          if (progress < 1) {
            requestAnimationFrame(animateCounter);
          } else {
            counter.textContent = target;
          }

        }

        requestAnimationFrame(animateCounter);

        observer.unobserve(counter);

      });

    }, {
      threshold: 0.5
    });

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });

  }


  /* ================= BUTTON HOVER LIGHT ================= */

  if (supportsHover) {

    document.querySelectorAll(".button").forEach(button => {

      button.addEventListener("mousemove", event => {

        const rect = button.getBoundingClientRect();

        button.style.setProperty(
          "--mouse-x",
          `${event.clientX - rect.left}px`
        );

        button.style.setProperty(
          "--mouse-y",
          `${event.clientY - rect.top}px`
        );

      });

    });

  }


  /* ================= INITIALIZATION ================= */

  updateNavbar();
  updateScrollTop();

});
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
        });
    });
}