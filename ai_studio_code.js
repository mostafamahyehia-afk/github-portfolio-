document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. Theme Toggle (Dark Navy Default <-> Soft White Light Mode)
     ======================================================================== */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const STORAGE_KEY = "mmy_portfolio_theme";

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    if (themeToggleBtn) {
      const nextLabel =
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
      themeToggleBtn.setAttribute("aria-label", nextLabel);
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  } else {
    applyTheme("dark");
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentTheme = htmlEl.getAttribute("data-theme") || "dark";
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(newTheme);
      localStorage.setItem(STORAGE_KEY, newTheme);
    });
  }

  /* ========================================================================
     2. Mobile Navigation Drawer
     ======================================================================== */
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  function setMenuOpen(isOpen) {
    if (!mobileToggle || !primaryNav) return;
    primaryNav.classList.toggle("is-open", isOpen);
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
    mobileToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (mobileToggle && primaryNav) {
    mobileToggle.addEventListener("click", () => {
      const currentlyOpen = primaryNav.classList.contains("is-open");
      setMenuOpen(!currentlyOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
  }

  /* ========================================================================
     3. Active Section Highlighting on Scroll
     ======================================================================== */
  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("active", isMatch);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ========================================================================
     4. Project Category Filtering
     ======================================================================== */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedCategory = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        const shouldShow =
          selectedCategory === "all" || cardCategory === selectedCategory;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  /* ========================================================================
     5. Project Details Modal (Exact Supplied Data & Pending Review Placeholders)
     ======================================================================== */
  const PROJECTS_DATA = {
    kamaran: {
      title: "Kamaran K4, K5 & K6 Secondary Infrastructure",
      organization: "Orascom Development",
      location: "El Gouna, Egypt",
      category: "Infrastructure",
      overview:
        "Secondary infrastructure project covering Kamaran K4, K5, and K6 in El Gouna.",
      role: "[Add your actual role and responsibilities]",
      problem: "[Describe the specific challenge you worked on]",
      objective: "[Add the objective of your assigned work]",
      implementation: "[Summarize your main activities]",
      tools: "[Confirm project-specific tools]",
      outcome: "[Add your verified deliverables or results]",
      lessons: "[Add key lessons learned once confirmed]"
    },
    sarai: {
      title: "Sarai Mega Infrastructure",
      organization: "Madinet Masr (MMHD)",
      location: "5th Settlement, Egypt",
      category: "Infrastructure",
      overview: "Infrastructure project at Sarai in the 5th Settlement.",
      role: "[Add your actual role and responsibilities]",
      problem: "[Describe the specific challenge you worked on]",
      objective: "[Add the objective of your assigned work]",
      implementation: "[Summarize your main activities]",
      tools: "[Confirm project-specific tools]",
      outcome: "[Add your verified deliverables or results]",
      lessons: "[Add key lessons learned once confirmed]"
    },
    leoni: {
      title: "Leoni Factory",
      organization: "Leoni",
      location: "Badr City, Egypt",
      category: "Industrial Facility",
      overview: "Factory project in Badr City.",
      role: "[Add your actual role and responsibilities]",
      problem: "[Describe the specific challenge you worked on]",
      objective: "[Add the objective of your assigned work]",
      implementation: "[Summarize your main activities]",
      tools: "[Confirm project-specific tools]",
      outcome: "[Add your verified deliverables or results]",
      lessons: "[Add key lessons learned once confirmed]"
    }
  };

  const modal = document.getElementById("project-modal");
  const modalCloseIconBtn = document.getElementById("modal-close");
  const modalCloseFooterBtn = document.getElementById("modal-close-btn");
  const detailButtons = document.querySelectorAll(".view-details-btn");

  let lastFocusedTrigger = null;

  function populateAndOpenModal(projectId, triggerBtn) {
    const data = PROJECTS_DATA[projectId];
    if (!data || !modal) return;

    lastFocusedTrigger = triggerBtn;

    document.getElementById("modal-category").textContent = data.category;
    document.getElementById("modal-location").textContent = data.location;
    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-org").textContent = data.organization;
    document.getElementById("modal-overview").textContent = data.overview;
    document.getElementById("modal-role").textContent = data.role;
    document.getElementById("modal-problem").textContent = data.problem;
    document.getElementById("modal-objective").textContent = data.objective;
    document.getElementById("modal-implementation").textContent =
      data.implementation;
    document.getElementById("modal-tools").textContent = data.tools;
    document.getElementById("modal-outcome").textContent = data.outcome;
    document.getElementById("modal-lessons").textContent = data.lessons;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseIconBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  detailButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const projectId = btn.getAttribute("data-project-id");
      populateAndOpenModal(projectId, btn);
    });
  });

  if (modalCloseIconBtn) {
    modalCloseIconBtn.addEventListener("click", closeModal);
  }

  if (modalCloseFooterBtn) {
    modalCloseFooterBtn.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal && !modal.hidden) {
        closeModal();
      } else if (primaryNav && primaryNav.classList.contains("is-open")) {
        setMenuOpen(false);
        mobileToggle.focus();
      }
    }
  });
});