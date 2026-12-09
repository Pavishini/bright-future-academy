/* ==========================================================================
   BRIGHT FUTURE ACADEMY — Interactive Scripts
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  initStickyHeader();
  initScrollProgressAndTopBtn();
  initMobileNav();
  initActiveSectionTracking();
  initScrollReveals(prefersReducedMotion);
  initTimelineDraw(prefersReducedMotion);
  initHeroParallax(prefersReducedMotion);
  initAnimatedCounters(prefersReducedMotion);
  initCourseModal();
  initTestimonialCarousel(prefersReducedMotion);
  initFaqAccordion();
  initEnquiryForm();
  initCreatorPill();
  initFooterYear();
});

/* ==================== STICKY HEADER ==================== */
function initStickyHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

/* ==================== SCROLL PROGRESS & BACK TO TOP ==================== */
function initScrollProgressAndTopBtn() {
  const progressBar = document.getElementById("scroll-progress-bar");
  const backToTop = document.getElementById("back-to-top");
  if (!progressBar && !backToTop) return;

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${percent.toFixed(2)}%`;
    }
    if (backToTop) {
      backToTop.classList.toggle("is-visible", scrollTop > 420);
    }
  };

  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });
}

/* ==================== MOBILE NAVIGATION ==================== */
function initMobileNav() {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (!navToggle || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  const toggleMenu = () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  };

  navToggle.addEventListener("click", toggleMenu);

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      closeMenu();
      navToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      navMenu.classList.contains("is-open") &&
      !navMenu.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

/* ==================== ACTIVE NAV LINK HIGHLIGHT ==================== */
function initActiveSectionTracking() {
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === activeId);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ==================== SCROLL REVEAL ANIMATIONS ==================== */
function initScrollReveals(prefersReducedMotion) {
  const elements = document.querySelectorAll(".reveal-on-scroll");
  if (!elements.length) return;

  // Assign staggered delays to cards inside grids/lists
  const staggerGroups = [
    ".courses-grid .course-card",
    ".features-grid .feature-card",
    ".timeline .timeline-step",
    ".about-highlights-grid .highlight-card",
  ];

  staggerGroups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${index * 95}ms`);
    });
  });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==================== TIMELINE LINE DRAW ANIMATION ==================== */
function initTimelineDraw(prefersReducedMotion) {
  const timeline = document.getElementById("learning-timeline");
  if (!timeline) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    timeline.classList.add("is-drawn");
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        timeline.classList.add("is-drawn");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(timeline);
}

/* ==================== HERO INTERACTIVE TILT PARALLAX ==================== */
function initHeroParallax(prefersReducedMotion) {
  if (prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

  const frame = document.querySelector(".hero-illustration-frame");
  const chips = document.querySelectorAll(".floating-chip");
  if (!frame) return;

  frame.addEventListener("mousemove", (event) => {
    const rect = frame.getBoundingClientRect();
    const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (event.clientY - rect.top) / rect.height - 0.5;

    const rotateY = xRatio * 7;
    const rotateX = -yRatio * 7;
    frame.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;

    chips.forEach((chip, idx) => {
      const factor = idx === 0 ? 12 : -10;
      chip.style.transform = `translate(${(xRatio * factor).toFixed(1)}px, ${(yRatio * factor).toFixed(1)}px)`;
    });
  });

  frame.addEventListener("mouseleave", () => {
    frame.style.transform = "";
    chips.forEach((chip) => {
      chip.style.transform = "";
    });
  });
}

/* ==================== ANIMATED COUNTERS (DEMO STATS) ==================== */
function initAnimatedCounters(prefersReducedMotion) {
  const counters = document.querySelectorAll(".stat-number[data-target]");
  if (!counters.length) return;

  const setFinalValue = (el) => {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    el.textContent = `${target}${suffix}`;
  };

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    counters.forEach(setFinalValue);
    return;
  }

  const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 1300;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.closest(".stat-item")?.classList.add("is-counted");
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.45 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* ==================== COURSE DETAILS MODAL ==================== */
function initCourseModal() {
  const modal = document.getElementById("course-modal");
  const titleEl = document.getElementById("modal-course-title");
  const summaryEl = document.getElementById("modal-course-summary");
  const pointsEl = document.getElementById("modal-course-points");
  const closeBtn = document.getElementById("modal-close");
  const cancelBtn = document.getElementById("modal-cancel-btn");
  const enquireBtn = document.getElementById("modal-enquire-btn");
  const courseSelect = document.getElementById("course");

  if (!modal || !titleEl || !summaryEl || !pointsEl) return;

  const courseDetails = {
    Mathematics: {
      summary:
        "Builds deep conceptual clarity across arithmetic, algebra, geometry, trigonometry, and analytical problem-solving.",
      points: [
        "Visual derivations and step-by-step worked examples",
        "Structured practice sheets graded from foundation to challenge level",
        "Regular speed & accuracy check-ins with individual doubt clearing",
      ],
    },
    Science: {
      summary:
        "Covers Physics, Chemistry, and Biology fundamentals with emphasis on reasoning, diagrams, and real-world applications.",
      points: [
        "Concept-first lessons connecting theory to everyday phenomena",
        "Dedicated diagram, formula, and numerical problem practice",
        "Topic-wise revision tests and constructive mentor feedback",
      ],
    },
    "Computer Science": {
      summary:
        "Develops computational thinking, programming logic, algorithms, and practical digital problem-solving skills.",
      points: [
        "Hands-on coding exercises in structured logic and core syntax",
        "Problem decomposition, flowcharts, and debugging habits",
        "Small-group mentorship on mini-projects and school assessments",
      ],
    },
    English: {
      summary:
        "Strengthens reading comprehension, grammar precision, structured composition, and confident spoken communication.",
      points: [
        "Practical grammar workshops and vocabulary building",
        "Guided essay, letter, and comprehension answering strategies",
        "Interactive speaking and presentation practice in small batches",
      ],
    },
    "Competitive Exam Preparation": {
      summary:
        "Prepares students systematically with aptitude strategies, mock practice papers, and disciplined time management.",
      points: [
        "Structured syllabus milestones and curated practice sets",
        "Timed mock assessments followed by detailed error analysis",
        "One-on-one strategy guidance to build exam-day composure",
      ],
    },
  };

  let activeCourse = "";
  let lastTrigger = null;

  const openModal = (courseName, triggerEl) => {
    const info = courseDetails[courseName];
    if (!info) return;

    activeCourse = courseName;
    lastTrigger = triggerEl || null;
    titleEl.textContent = courseName;
    summaryEl.textContent = info.summary;
    pointsEl.innerHTML = info.points.map((point) => `<li>${point}</li>`).join("");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll(".course-learn-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.course, btn);
    });
  });

  document.querySelectorAll("[data-select-course]").forEach((link) => {
    link.addEventListener("click", () => {
      if (courseSelect) {
        courseSelect.value = link.dataset.selectCourse;
      }
    });
  });

  if (enquireBtn) {
    enquireBtn.addEventListener("click", () => {
      if (courseSelect && activeCourse) {
        courseSelect.value = activeCourse;
        const formGroup = courseSelect.closest(".form-group");
        if (formGroup) formGroup.classList.remove("has-error");
        const err = document.getElementById("course-error");
        if (err) err.textContent = "";
      }
      closeModal();
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  closeBtn?.addEventListener("click", closeModal);
  cancelBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

/* ==================== TESTIMONIALS CAROUSEL ==================== */
function initTestimonialCarousel(prefersReducedMotion) {
  const track = document.getElementById("testimonial-track");
  const prevBtn = document.getElementById("testimonial-prev");
  const nextBtn = document.getElementById("testimonial-next");
  const dots = Array.from(document.querySelectorAll(".carousel-dot"));
  const carouselRoot = document.querySelector(".testimonial-carousel");

  if (!track || !prevBtn || !nextBtn || !dots.length) return;

  const slides = Array.from(track.children);
  const totalSlides = slides.length;
  let currentSlide = 0;
  let autoTimer = null;

  const goToSlide = (index) => {
    currentSlide = (index + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;

    slides.forEach((slide, idx) => {
      slide.classList.toggle("is-active", idx === currentSlide);
    });

    dots.forEach((dot, idx) => {
      const isActive = idx === currentSlide;
      dot.classList.toggle("active", isActive);
      dot.setAttribute("aria-selected", String(isActive));
    });
  };

  goToSlide(0);

  prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const slideIdx = Number(dot.dataset.slide || 0);
      goToSlide(slideIdx);
    });
  });

  carouselRoot?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") goToSlide(currentSlide - 1);
    if (event.key === "ArrowRight") goToSlide(currentSlide + 1);
  });

  if (!prefersReducedMotion) {
    const startAuto = () => {
      stopAuto();
      autoTimer = window.setInterval(() => goToSlide(currentSlide + 1), 6500);
    };

    const stopAuto = () => {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
    };

    startAuto();
    carouselRoot?.addEventListener("mouseenter", stopAuto);
    carouselRoot?.addEventListener("mouseleave", startAuto);
    carouselRoot?.addEventListener("focusin", stopAuto);
    carouselRoot?.addEventListener("focusout", startAuto);
  }
}

/* ==================== FAQ ACCORDION ==================== */
function initFaqAccordion() {
  const questions = Array.from(document.querySelectorAll(".faq-question"));
  if (!questions.length) return;

  questions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      const targetId = btn.getAttribute("aria-controls");
      const targetPanel = targetId ? document.getElementById(targetId) : null;

      // Close other open panels for a clean accordion experience
      questions.forEach((otherBtn) => {
        if (otherBtn === btn) return;
        otherBtn.setAttribute("aria-expanded", "false");
        const otherId = otherBtn.getAttribute("aria-controls");
        const otherPanel = otherId ? document.getElementById(otherId) : null;
        otherPanel?.classList.remove("is-open");
      });

      btn.setAttribute("aria-expanded", String(!isExpanded));
      targetPanel?.classList.toggle("is-open", !isExpanded);
    });
  });
}

/* ==================== ENQUIRY FORM VALIDATION ==================== */
function initEnquiryForm() {
  const form = document.getElementById("enquiry-form");
  if (!form) return;

  const fields = {
    fullName: {
      input: document.getElementById("full-name"),
      errorEl: document.getElementById("full-name-error"),
      validate: (val) => {
        if (!val.trim()) return "Please enter your full name.";
        if (val.trim().length < 2) return "Full name must be at least 2 characters.";
        return "";
      },
    },
    email: {
      input: document.getElementById("email"),
      errorEl: document.getElementById("email-error"),
      validate: (val) => {
        const trimmed = val.trim();
        if (!trimmed) return "Please enter an email address.";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(trimmed)) return "Please enter a valid email address (e.g. name@example.com).";
        return "";
      },
    },
    phone: {
      input: document.getElementById("phone"),
      errorEl: document.getElementById("phone-error"),
      validate: (val) => {
        const trimmed = val.trim();
        if (!trimmed) return "Please enter a phone number.";
        const digitsOnly = trimmed.replace(/\D/g, "");
        const allowedChars = /^[+\d\s()-]+$/.test(trimmed);
        if (!allowedChars || digitsOnly.length < 10 || digitsOnly.length > 15) {
          return "Please enter a valid phone number (10 to 15 digits).";
        }
        return "";
      },
    },
    course: {
      input: document.getElementById("course"),
      errorEl: document.getElementById("course-error"),
      validate: (val) => (!val ? "Please select a course of interest." : ""),
    },
    message: {
      input: document.getElementById("message"),
      errorEl: document.getElementById("message-error"),
      validate: (val) => {
        if (!val.trim()) return "Please enter a brief enquiry message.";
        if (val.trim().length < 10) return "Please enter at least 10 characters in your message.";
        return "";
      },
    },
  };

  const successBanner = document.getElementById("form-success-banner");
  const successText = document.getElementById("form-success-text");

  const validateField = (key) => {
    const field = fields[key];
    if (!field?.input || !field.errorEl) return true;

    const message = field.validate(field.input.value);
    const group = field.input.closest(".form-group");
    field.errorEl.textContent = message;
    if (group) group.classList.toggle("has-error", Boolean(message));
    return !message;
  };

  Object.keys(fields).forEach((key) => {
    const { input } = fields[key];
    if (!input) return;

    const eventName = input.tagName === "SELECT" ? "change" : "input";
    input.addEventListener(eventName, () => {
      if (input.closest(".form-group")?.classList.contains("has-error")) {
        validateField(key);
      }
      if (successBanner) successBanner.hidden = true;
    });

    input.addEventListener("blur", () => validateField(key));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;
    let isValid = true;

    Object.keys(fields).forEach((key) => {
      const ok = validateField(key);
      if (!ok) {
        isValid = false;
        if (!firstInvalid) firstInvalid = fields[key].input;
      }
    });

    if (!isValid) {
      if (successBanner) successBanner.hidden = true;
      firstInvalid?.focus();
      return;
    }

    const submittedName = fields.fullName.input.value.trim();
    const submittedCourse = fields.course.input.value;

    if (successText && successBanner) {
      successText.textContent = `Thank you, ${submittedName}. Your enquiry for ${submittedCourse} passed validation. Note: this is a static website preview — connect a form backend or email service before live deployment.`;
      successBanner.hidden = false;
    }

    form.reset();
    Object.keys(fields).forEach((key) => {
      fields[key].input?.closest(".form-group")?.classList.remove("has-error");
      if (fields[key].errorEl) fields[key].errorEl.textContent = "";
    });
  });
}

/* ==================== CREATOR OWNERSHIP BADGE ==================== */
function initCreatorPill() {
  const pill = document.getElementById("creator-pill");
  const closeBtn = document.getElementById("creator-pill-close");
  if (!pill || !closeBtn) return;

  try {
    if (window.sessionStorage.getItem("bfa_creator_pill_dismissed") === "1") {
      pill.remove();
      return;
    }
  } catch {
    // Ignore storage access restrictions
  }

  closeBtn.addEventListener("click", () => {
    pill.classList.add("is-dismissed");
    try {
      window.sessionStorage.setItem("bfa_creator_pill_dismissed", "1");
    } catch {
      // Ignore storage access restrictions
    }
    window.setTimeout(() => pill.remove(), 260);
  });
}

/* ==================== FOOTER YEAR ==================== */
function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
