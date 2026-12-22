/**
 * Payal Vanpariya — Portfolio Interactive Controller
 * Pure Vanilla JavaScript (ES6+)
 */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const PROJECT_DATA = {
    chatbot: {
      type: "Python Desktop Application",
      title: "Chatbot (Python)",
      image: "assets/images/project-chatbot.jpg",
      desc: "A voice-enabled desktop chatbot built in Python that combines speech recognition, intelligent response handling, and a clean Tkinter graphical user interface for hands-free interaction.",
      features: [
        "Voice-enabled desktop chatbot",
        "Speech Recognition",
        "Response Handling",
        "GUI using Tkinter"
      ],
      tags: ["Python", "Tkinter", "Speech Recognition"]
    },
    blog: {
      type: "Django Web Application",
      title: "Blog Post Management System (Django)",
      image: "assets/images/project-blog.jpg",
      desc: "A database-driven Django content management system supporting full CRUD post operations, structured category organization, and dedicated interfaces for both users and administrators.",
      features: [
        "Post Management (CRUD)",
        "Category Management",
        "User & Admin Interface",
        "Database Management"
      ],
      tags: ["Python", "Django", "MySQL", "HTML5", "CSS3"]
    },
    cafe: {
      type: "Django Web Application",
      title: "Café Management System (Django)",
      image: "assets/images/project-cafe.svg",
      desc: "An interactive café web platform developed with Django featuring user login, dynamic menu management, shopping cart and order workflows, and an administrative dashboard.",
      features: [
        "User Login",
        "Menu Management",
        "Cart & Order Management",
        "Admin Dashboard"
      ],
      tags: ["Python", "Django", "MySQL", "JavaScript"]
    },
    salon: {
      type: "Django Web Application",
      title: "Salon Management System (Django)",
      image: "assets/images/project-salon.jpg",
      desc: "A structured salon management and booking application built with Django to handle customer registration and login, service listings, appointment scheduling, and customer records.",
      features: [
        "User Registration & Login",
        "Service Management",
        "Appointment Booking",
        "Customer Management"
      ],
      tags: ["Python", "Django", "MySQL", "HTML5", "CSS3"]
    }
  };

  /* ------------------------------------------------------------------------
     1. Smooth Page Entrance Transition
     ------------------------------------------------------------------------ */
  function initPageTransition() {
    const curtain = document.getElementById("pageTransition");
    if (!curtain) return;

    const dismiss = () => {
      curtain.classList.add("is-done");
      document.body.classList.add("is-loaded");
    };

    if (prefersReducedMotion) {
      dismiss();
      return;
    }

    window.addEventListener("load", () => {
      window.setTimeout(dismiss, 420);
    });

    // Safety fallback if load already fired
    if (document.readyState === "complete") {
      window.setTimeout(dismiss, 420);
    }
  }

  /* ------------------------------------------------------------------------
     2. Toast Notification Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("is-visible");
    toast.setAttribute("aria-hidden", "false");

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
      toast.setAttribute("aria-hidden", "true");
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     3. Animated Typing Effect
     ------------------------------------------------------------------------ */
  function initTypingEffect() {
    const target = document.getElementById("typedRole");
    if (!target) return;

    const roles = ["Python Developer", "Django Developer", "Web Developer"];

    if (prefersReducedMotion) {
      target.textContent = roles.join(" | ");
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    function tick() {
      const current = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        target.textContent = current.slice(0, charIndex);

        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(tick, 320);
          return;
        }
        window.setTimeout(tick, 45);
      } else {
        charIndex += 1;
        target.textContent = current.slice(0, charIndex);

        if (charIndex === current.length) {
          isDeleting = true;
          window.setTimeout(tick, 1800);
          return;
        }
        window.setTimeout(tick, 80);
      }
    }

    window.setTimeout(tick, 1600);
  }

  /* ------------------------------------------------------------------------
     4. Glowing Cursor-Following Effects
     ------------------------------------------------------------------------ */
  function initCursorEffects() {
    if (!hasFinePointer || prefersReducedMotion) return;

    const glow = document.getElementById("cursorGlow");
    const ring = document.getElementById("cursorRing");
    if (!glow || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;
    let ringX = mouseX;
    let ringY = mouseY;
    let active = false;

    window.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!active) {
          active = true;
          document.body.classList.add("has-pointer");
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      active = false;
      document.body.classList.remove("has-pointer");
    });

    const interactiveSelector = "a, button, input, textarea, .project-card, .skill-card";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelector)) {
        ring.classList.add("is-hovering");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactiveSelector)) {
        ring.classList.remove("is-hovering");
      }
    });

    function animate() {
      glowX += (mouseX - glowX) * 0.1;
      glowY += (mouseY - glowY) * 0.1;
      ringX += (mouseX - ringX) * 0.24;
      ringY += (mouseY - ringY) * 0.24;

      glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      window.requestAnimationFrame(animate);
    }

    window.requestAnimationFrame(animate);
  }

  /* ------------------------------------------------------------------------
     5. Navigation, Active Section Highlight & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const toggle = document.getElementById("navToggle");
    const drawer = document.getElementById("mobileDrawer");
    const navLinks = document.querySelectorAll(".nav__link");
    const drawerLinks = document.querySelectorAll(".mobile-drawer__link");
    const sections = document.querySelectorAll("main section[id]");

    function setDrawer(open) {
      if (!toggle || !drawer) return;
      toggle.classList.toggle("is-open", open);
      drawer.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("drawer-open", open);
    }

    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const isOpen = drawer.classList.contains("is-open");
        setDrawer(!isOpen);
      });

      drawerLinks.forEach((link) => {
        link.addEventListener("click", () => setDrawer(false));
      });

      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
          setDrawer(false);
        }
      });
    }

    // Header backdrop on scroll
    function onScrollHeader() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }
    window.addEventListener("scroll", onScrollHeader, { passive: true });
    onScrollHeader();

    // Active section indicator via IntersectionObserver
    if ("IntersectionObserver" in window && sections.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.nav === id);
            });
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );

      sections.forEach((sec) => sectionObserver.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     6. Scroll-Triggered Reveal Animations, Skill Bars & Timeline Progress
     ------------------------------------------------------------------------ */
  function initScrollAnimations() {
    const revealEls = document.querySelectorAll(".reveal-up, .reveal-scale");
    const skillCards = document.querySelectorAll(".skill-card");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
      skillCards.forEach((card) => {
        const fill = card.querySelector(".skill-card__fill");
        if (fill) fill.style.width = `${card.dataset.level || 85}%`;
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");

          if (entry.target.classList.contains("skill-card")) {
            const fill = entry.target.querySelector(".skill-card__fill");
            if (fill) {
              fill.style.width = `${entry.target.dataset.level || 85}%`;
            }
          }
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    // Scroll-driven Parallax & Timeline Progress & Back-to-Top Ring
    const parallaxEls = document.querySelectorAll("[data-parallax]");
    const timeline = document.getElementById("eduTimeline");
    const timelineProgress = document.getElementById("timelineProgress");
    const backToTop = document.getElementById("backToTop");
    const progressCircle = document.getElementById("scrollProgressCircle");
    const circleLength = 119.38;

    let ticking = false;

    function updateOnScroll() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollFraction = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      // Parallax background orbs
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0");
        el.style.transform = `translate3d(0, ${(scrollY * speed).toFixed(1)}px, 0)`;
      });

      // Education timeline vertical fill
      if (timeline && timelineProgress) {
        const rect = timeline.getBoundingClientRect();
        const triggerStart = window.innerHeight * 0.78;
        const progress = Math.min(1, Math.max(0, (triggerStart - rect.top) / rect.height));
        timelineProgress.style.height = `${(progress * 100).toFixed(1)}%`;
      }

      // Back to top visibility & SVG circular progress
      if (backToTop) {
        backToTop.classList.toggle("is-visible", scrollY > 360);
      }
      if (progressCircle) {
        const offset = circleLength - scrollFraction * circleLength;
        progressCircle.style.strokeDashoffset = offset.toFixed(2);
      }

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }

    updateOnScroll();
  }

  /* ------------------------------------------------------------------------
     7. Interactive Skill Category Filters
     ------------------------------------------------------------------------ */
  function initSkillFilters() {
    const filterButtons = document.querySelectorAll("[data-skill-filter]");
    const cards = document.querySelectorAll(".skill-card");
    if (!filterButtons.length || !cards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.skillFilter;

        filterButtons.forEach((b) => {
          const isMatch = b === btn;
          b.classList.toggle("is-active", isMatch);
          b.setAttribute("aria-selected", String(isMatch));
        });

        cards.forEach((card) => {
          const matches = filter === "all" || card.dataset.skillCategory === filter;
          card.classList.toggle("is-hidden", !matches);

          if (matches) {
            card.classList.add("is-revealed");
            const fill = card.querySelector(".skill-card__fill");
            if (fill) {
              fill.style.width = "0";
              window.requestAnimationFrame(() => {
                fill.style.width = `${card.dataset.level || 85}%`;
              });
            }
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Interactive Project Card Hover Tilt & Spotlight
     ------------------------------------------------------------------------ */
  function initProjectCards() {
    const cards = document.querySelectorAll(".tilt-card");
    if (!hasFinePointer || prefersReducedMotion) return;

    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

        const rotateY = ((x / rect.width) - 0.5) * 6;
        const rotateX = ((y / rect.height) - 0.5) * -6;
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Project Details Modal
     ------------------------------------------------------------------------ */
  function initProjectModal() {
    const modal = document.getElementById("projectModal");
    if (!modal) return;

    const modalImage = document.getElementById("modalImage");
    const modalType = document.getElementById("modalType");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");
    const modalFeatures = document.getElementById("modalFeatures");
    const modalTags = document.getElementById("modalTags");
    const closeTriggers = modal.querySelectorAll("[data-modal-close]");
    const detailButtons = document.querySelectorAll(".project-details-btn");
    let lastFocused = null;

    function openModal(key) {
      const data = PROJECT_DATA[key];
      if (!data) return;

      lastFocused = document.activeElement;
      modalImage.src = data.image;
      modalImage.alt = `${data.title} preview`;
      modalType.textContent = data.type;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;

      modalFeatures.innerHTML = "";
      data.features.forEach((feat) => {
        const li = document.createElement("li");
        li.textContent = feat;
        modalFeatures.appendChild(li);
      });

      modalTags.innerHTML = "";
      data.tags.forEach((tag) => {
        const span = document.createElement("span");
        span.className = "tech-tag";
        span.textContent = tag;
        modalTags.appendChild(span);
      });

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");

      const closeBtn = modal.querySelector(".modal__close");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    detailButtons.forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.project));
    });

    closeTriggers.forEach((trigger) => {
      trigger.addEventListener("click", closeModal);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Subtle Button Ripple, Copy Actions, Resume Notice & Contact Form
     ------------------------------------------------------------------------ */
  function initInteractions() {
    // Button ripple click effect
    if (!prefersReducedMotion) {
      document.querySelectorAll(".btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const rect = btn.getBoundingClientRect();
          const size = Math.max(rect.width, rect.height);
          const ripple = document.createElement("span");
          ripple.className = "btn-ripple";
          ripple.style.width = `${size}px`;
          ripple.style.height = `${size}px`;
          ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
          ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
          btn.appendChild(ripple);
          ripple.addEventListener("animationend", () => ripple.remove());
        });
      });
    }

    // Resume placeholder download feedback
    document.querySelectorAll(".resume-download-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        showToast("Downloading resume placeholder (Payal_Vanpariya_Resume.pdf)");
      });
    });

    // Copy to clipboard buttons
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.dataset.copy;
        if (!value) return;

        try {
          await navigator.clipboard.writeText(value);
          const original = btn.textContent;
          btn.textContent = "Copied!";
          showToast(`Copied ${value} to clipboard`);
          window.setTimeout(() => {
            btn.textContent = original;
          }, 1800);
        } catch {
          showToast(`Contact: ${value}`);
        }
      });
    });

    // Contact Form Validation & Submission
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");

    if (form && feedback) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const subject = form.subject.value.trim();
        const message = form.message.value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || !email || !subject || !message) {
          feedback.textContent = "Please fill in all fields before sending.";
          feedback.classList.add("is-error");
          return;
        }

        if (!emailPattern.test(email)) {
          feedback.textContent = "Please enter a valid email address.";
          feedback.classList.add("is-error");
          return;
        }

        feedback.classList.remove("is-error");
        feedback.textContent = `Thanks ${name}! Opening your email draft to payalvanpariya341@gmail.com...`;
        showToast("Message validated — ready to send via your email client.");

        const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
        const mailtoBody = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );

        window.location.href = `mailto:payalvanpariya341@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
        form.reset();
      });
    }

    // Dynamic footer year
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     Initialize Portfolio Modules
     ------------------------------------------------------------------------ */
  initPageTransition();
  initTypingEffect();
  initCursorEffects();
  initNavigation();
  initScrollAnimations();
  initSkillFilters();
  initProjectCards();
  initProjectModal();
  initInteractions();
})();
