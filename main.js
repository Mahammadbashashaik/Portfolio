/* ==========================================================================
   Mahammad Basha Shaik — Portfolio Interactions
   Zero-dependency vanilla JavaScript for navigation, parallax, scroll reveals,
   skill filtering, 3D tilt cards, project modal, email copy, and contact form.
   ========================================================================== */

(() => {
  "use strict";

  const EMAIL = "mahammadbashashaik143@gmail.com";
  // Optional: Paste a free Formspree endpoint URL (e.g. "https://formspree.io/f/xxxxxxx")
  // Leave empty to open the visitor's default email app with a pre-filled message.
  const FORMSPREE_ENDPOINT = "";

  /* ------------------------------------------------------------------------
     Skills Data (complete list from resume, categorized for recruiters)
     ------------------------------------------------------------------------ */
  const SKILLS = [
    { name: "Java", category: "languages", highlight: true },
    { name: "C", category: "languages" },
    { name: "C++", category: "languages" },
    { name: "Python", category: "languages" },
    { name: "SQL", category: "languages", highlight: true },

    { name: "Core Java", category: "backend", highlight: true },
    { name: "OOP", category: "backend" },
    { name: "Collections Framework", category: "backend" },
    { name: "Exception Handling", category: "backend" },
    { name: "Spring Boot", category: "backend", highlight: true },
    { name: "REST APIs", category: "backend", highlight: true },
    { name: "HTTP", category: "backend" },
    { name: "Client-Server Architecture", category: "backend" },
    { name: "JDBC", category: "backend" },

    { name: "HTML5", category: "frontend", highlight: true },
    { name: "CSS3", category: "frontend", highlight: true },
    { name: "JavaScript", category: "frontend", highlight: true },
    { name: "Responsive Web Design", category: "frontend" },

    { name: "MySQL", category: "tools", highlight: true },
    { name: "CRUD Operations", category: "tools" },
    { name: "Joins & Normalization", category: "tools" },
    { name: "Git", category: "tools", highlight: true },
    { name: "GitHub", category: "tools" },
    { name: "Maven", category: "tools" },
    { name: "Postman", category: "tools" },
    { name: "Eclipse", category: "tools" },
    { name: "IntelliJ IDEA", category: "tools" },
    { name: "VS Code", category: "tools" },
  ];

  /* ------------------------------------------------------------------------
     Projects Data (used by the interactive detail modal)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    "student-records": {
      index: "Project 01 / Console Application",
      title: "Student Record Management System",
      stack: "Core Java · OOP · Collections Framework · Exception Handling",
      description:
        "A menu-driven Java application designed to manage student records cleanly and reliably through complete CRUD operations.",
      features: [
        "Implemented Add, View, Search, Update, and Delete workflows with an intuitive console menu.",
        "Structured entities using Object-Oriented Programming (encapsulation, classes, and objects).",
        "Used the Java Collections Framework for efficient in-memory storage and fast retrieval.",
        "Added exception handling and input validation to gracefully manage invalid user entries.",
      ],
      secondaryLabel: "View Resume",
      secondaryUrl: "./assets/Mahammad_Basha_Shaik_Resume.pdf",
    },
    "portfolio-site": {
      index: "Project 02 / Web Application",
      title: "Student Portfolio Website",
      stack: "HTML5 · CSS3 · JavaScript · Responsive Design",
      description:
        "A modern, dark editorial personal portfolio built to present technical skills, education, certifications, and software projects cleanly for recruiters.",
      features: [
        "Fully responsive layout crafted with CSS Grid, Flexbox, and fluid typography across mobile and desktop.",
        "Interactive skill category filtering, 3D card hover effects, scroll reveals, and a project details modal.",
        "Accessibility-ready semantic HTML5, keyboard navigation, and reduced-motion support.",
        "Self-contained static architecture ready for instant hosting on GitHub Pages, Netlify, or Vercel.",
      ],
      secondaryLabel: "Connect on LinkedIn",
      secondaryUrl: "https://www.linkedin.com/in/mahammad-basha-shaik-9276b632",
    },
  };

  /* ------------------------------------------------------------------------
     Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  const closeMenu = () => {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  };

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Effects: Progress Bar, Glass Navbar, Hero Parallax, Active Nav
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const heroVisual = document.getElementById("heroVisual");
  const navItems = Array.from(document.querySelectorAll("[data-nav]"));
  const sections = navItems
    .map((a) => document.getElementById(a.dataset.nav))
    .filter(Boolean);

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onScroll = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 36);
    }

    if (scrollProgress && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      scrollProgress.style.width = `${pct}%`;
    }

    if (heroVisual && !prefersReducedMotion && window.innerWidth > 860) {
      const offset = Math.min(scrollY * 0.14, 70);
      heroVisual.style.transform = `translate3d(0, ${-offset}px, 0)`;
    } else if (heroVisual) {
      heroVisual.style.transform = "";
    }

    // Highlight active section link
    let currentId = "";
    const trigger = scrollY + 180;
    sections.forEach((sec) => {
      if (sec.offsetTop <= trigger) {
        currentId = sec.id;
      }
    });
    navItems.forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === currentId);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ------------------------------------------------------------------------
     Skills Rendering & Category Filter
     ------------------------------------------------------------------------ */
  const skillsCloud = document.getElementById("skillsCloud");
  const filterBtns = document.querySelectorAll(".filter-btn");

  const renderSkills = (filter = "all") => {
    if (!skillsCloud) return;
    const filtered =
      filter === "all" ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

    skillsCloud.innerHTML = "";
    filtered.forEach((skill) => {
      const span = document.createElement("span");
      span.className = `skill-pill${skill.highlight ? " highlight" : ""}`;
      span.textContent = skill.name;
      skillsCloud.appendChild(span);
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderSkills(btn.dataset.filter);
    });
  });

  renderSkills("all");

  /* ------------------------------------------------------------------------
     Subtle 3D Tilt on Project Cards (Desktop only)
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        if (window.innerWidth <= 860) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Project Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalIndex = document.getElementById("modalIndex");
  const modalTitle = document.getElementById("modalTitle");
  const modalStack = document.getElementById("modalStack");
  const modalDesc = document.getElementById("modalDesc");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalContactBtn = document.getElementById("modalContactBtn");
  const modalSecondaryBtn = document.getElementById("modalSecondaryBtn");

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  const openModal = (projectKey) => {
    const data = PROJECTS[projectKey];
    if (!modal || !data) return;
    modalIndex.textContent = data.index;
    modalTitle.textContent = data.title;
    modalStack.textContent = data.stack;
    modalDesc.textContent = data.description;
    modalFeatures.innerHTML = data.features.map((f) => `<li>${f}</li>`).join("");
    modalSecondaryBtn.textContent = data.secondaryLabel;
    modalSecondaryBtn.href = data.secondaryUrl;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  };

  document.querySelectorAll("[data-project]").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.project));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.project);
      }
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modalContactBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeMenu();
    }
  });

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  const toast = document.getElementById("toast");
  const toastTitle = document.getElementById("toastTitle");
  const toastMessage = document.getElementById("toastMessage");
  let toastTimer = null;

  const showToast = (title, message, isError = false) => {
    if (!toast || !toastTitle || !toastMessage) return;
    toastTitle.textContent = title;
    toastMessage.textContent = message;
    toast.classList.toggle("error", isError);
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 4500);
  };

  /* ------------------------------------------------------------------------
     One-Click Copy Email
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  copyEmailBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyEmailBtn.textContent = "Copied";
      showToast("Email copied", `${EMAIL} is ready to paste.`);
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 2200);
    } catch {
      showToast("Copy manually", EMAIL, true);
    }
  });

  /* ------------------------------------------------------------------------
     Contact Form Handling (Static-Host Safe)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !message) {
      showToast("Missing details", "Please fill in your name, email, and message.", true);
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      showToast("Invalid email", "Please enter a valid email address.", true);
      return;
    }

    // If the owner adds a Formspree endpoint, send directly
    if (FORMSPREE_ENDPOINT) {
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error("Submission failed");
        showToast("Enquiry sent", "Thanks for reaching out — I'll reply soon!");
        contactForm.reset();
        return;
      } catch {
        showToast("Fallback opened", "Couldn't reach form server — opening your email app instead.", true);
      }
    }

    // Default static-friendly behavior: open pre-filled email draft
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    showToast("Email draft ready", "Your email client should open with your message pre-filled.");
    contactForm.reset();
  });
})();
