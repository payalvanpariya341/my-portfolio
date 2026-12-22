document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const navbar = document.getElementById("navbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const filterTabs = document.getElementById("filterTabs");
  const filterIndicator = filterTabs ? filterTabs.querySelector(".filter-indicator") : null;
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const copyButtons = document.querySelectorAll(".copy-btn");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const toast = document.getElementById("toast");
  const typedRoleEl = document.getElementById("typedRole");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  // Theme initialization & toggle
  const savedTheme = localStorage.getItem("pv-portfolio-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    html.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = html.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      localStorage.setItem("pv-portfolio-theme", next);
    });
  }

  // Mobile menu toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Typing animation for hero role
  if (typedRoleEl && !prefersReducedMotion) {
    const roles = [
      "Python & Django Developer",
      "Full-Stack Web Builder",
      "MySQL & CRUD Specialist",
      "React-Trained Developer"
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let isDeleting = true;

    function tickTyping() {
      const current = roles[roleIdx];
      if (isDeleting) {
        charIdx--;
        typedRoleEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tickTyping, 320);
          return;
        }
        setTimeout(tickTyping, 36);
      } else {
        charIdx++;
        typedRoleEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          isDeleting = true;
          setTimeout(tickTyping, 1900);
          return;
        }
        setTimeout(tickTyping, 62);
      }
    }

    setTimeout(tickTyping, 1700);
  }

  // Animated Counters
  function animateCounter(el) {
    if (el.dataset.counted === "true") return;
    el.dataset.counted = "true";

    const target = parseFloat(el.dataset.target || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";

    if (prefersReducedMotion) {
      el.textContent = target.toFixed(decimals) + suffix;
      return;
    }

    const duration = 1200;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = value.toFixed(decimals) + suffix;
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = target.toFixed(decimals) + suffix;
      }
    }

    requestAnimationFrame(frame);
  }

  const counters = document.querySelectorAll(".counter");
  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  } else {
    counters.forEach(animateCounter);
  }

  // 3D Tilt & Spotlight Effect
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -4.5;
        const rotateY = ((x - centerX) / centerX) * 4.5;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // Sliding Filter Indicator & Animated Project Filtering
  function moveFilterIndicator(activeBtn) {
    if (!filterTabs || !filterIndicator || !activeBtn) return;
    const tabsRect = filterTabs.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const offsetLeft = btnRect.left - tabsRect.left - 4.8;
    filterIndicator.style.width = `${btnRect.width}px`;
    filterIndicator.style.transform = `translateX(${Math.max(0, offsetLeft)}px)`;
  }

  const initialActive = document.querySelector(".filter-btn.active");
  if (initialActive) {
    requestAnimationFrame(() => moveFilterIndicator(initialActive));
  }
  window.addEventListener("resize", () => {
    const active = document.querySelector(".filter-btn.active");
    if (active) moveFilterIndicator(active);
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      moveFilterIndicator(btn);

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        if (prefersReducedMotion) {
          card.classList.toggle("hidden", !match);
          return;
        }

        if (match) {
          card.classList.remove("hidden");
          card.classList.add("filtering-out");
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              card.classList.remove("filtering-out");
            });
          });
        } else {
          card.classList.add("filtering-out");
          setTimeout(() => {
            if (card.classList.contains("filtering-out")) {
              card.classList.add("hidden");
            }
          }, 220);
        }
      });
    });
  });

  // Copy contact details
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied "${value}" to clipboard`);
      } catch {
        showToast(`Copy manually: ${value}`);
      }
    });
  });

  // Contact form mailto handler
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !email || !message) {
        if (formStatus) formStatus.textContent = "Please fill in all fields.";
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:payalvanpariya341@gmail.com?subject=${subject}&body=${body}`;

      if (formStatus) {
        formStatus.textContent = "Opening your email client to send the message...";
      }
      showToast("Email draft opened!");
      contactForm.reset();
    });
  }

  // Assign stagger delays to children
  document.querySelectorAll(".stagger-group").forEach((group) => {
    const children = group.querySelectorAll(".reveal-child");
    children.forEach((child, idx) => {
      child.style.setProperty("--stagger-delay", `${idx * 0.09}s`);
    });
  });

  // Scroll Reveal & Timeline Draw
  const revealTargets = document.querySelectorAll(".reveal, .reveal-child");
  const timelineEl = document.getElementById("educationTimeline");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => observer.observe(el));

    if (timelineEl) {
      const timelineObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              timelineEl.classList.add("drawn");
              obs.unobserve(timelineEl);
            }
          });
        },
        { threshold: 0.25 }
      );
      timelineObserver.observe(timelineEl);
    }
  } else {
    revealTargets.forEach((el) => el.classList.add("visible"));
    if (timelineEl) timelineEl.classList.add("drawn");
  }

  // Scroll Progress, Navbar Shadow, Active Link & Back to Top
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a");

  function onScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 16);
    }
    if (backToTop) {
      backToTop.classList.toggle("visible", scrollY > 420);
    }

    const scrollPos = scrollY + 130;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      }
    });
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
});
