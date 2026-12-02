/* ==========================================================================
   DATA ANALYST PORTFOLIO — INTERACTIVITY & ANIMATIONS
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Copyright Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-link");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.className = isOpen ? "bx bx-x" : "bx bx-menu";
      }
    });

    // Close menu when a link is clicked
    navItems.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        const icon = menuToggle.querySelector("i");
        if (icon) icon.className = "bx bx-menu";
      });
    });
  }

  // 3. Navbar Background on Scroll & Scroll Progress Bar
  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("scroll-progress");

  const handleScroll = () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 24);
    }

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, scrolled))}%`;
    }

    updateActiveNavLink();
  };

  // Highlight active section in navbar
  const sections = document.querySelectorAll("main section[id]");
  const updateActiveNavLink = () => {
    const scrollPos = window.scrollY + 140;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`);

      if (matchingLink) {
        if (scrollPos >= top && scrollPos < top + height) {
          navItems.forEach((l) => l.classList.remove("active"));
          matchingLink.classList.add("active");
        }
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 4. Typing Effect in Hero Section (EDITABLE phrases)
  const typedRoleEl = document.getElementById("typed-role");
  const phrases = [
    "clear business insights.",
    "interactive Power BI stories.",
    "automated SQL & Python pipelines.",
    "confident decisions."
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const typeLoop = () => {
    if (!typedRoleEl) return;

    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      typedRoleEl.textContent = currentPhrase.slice(0, charIndex);
    } else {
      charIndex++;
      typedRoleEl.textContent = currentPhrase.slice(0, charIndex);
    }

    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 350;
    }

    setTimeout(typeLoop, delay);
  };

  typeLoop();

  // 5. Intersection Observer for Reveal Animations & Skill Progress Bars
  const revealElements = document.querySelectorAll(".reveal");
  const skillBars = document.querySelectorAll(".skill-bar");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          // Animate skill bar if inside or itself
          const bar = entry.target.classList.contains("skill-bar")
            ? entry.target
            : entry.target.querySelector(".skill-bar");

          if (bar) {
            const fill = bar.querySelector(".skill-bar-fill");
            const targetWidth = bar.getAttribute("data-progress");
            if (fill && targetWidth) {
              fill.style.width = `${targetWidth}%`;
            }
          }

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => observer.observe(el));

  // Fallback for skill bars in case cards were already visible
  skillBars.forEach((bar) => {
    const parentCard = bar.closest(".reveal");
    if (!parentCard) observer.observe(bar);
  });

  // 6. Project Filtering by Tool (All, Power BI, SQL, Python, Excel)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedFilter = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const tools = card.getAttribute("data-tools") || "";
        const shouldShow =
          selectedFilter === "all" ||
          tools.split(" ").includes(selectedFilter);

        card.classList.toggle("hidden-project", !shouldShow);
      });
    });
  });

  // 7. Contact Form Validation & Feedback
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const subject = contactForm.subject.value.trim();
      const message = contactForm.message.value.trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !subject || !message) {
        formStatus.textContent = "Please fill in all fields before sending.";
        formStatus.className = "form-status error";
        return;
      }

      if (!emailRegex.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.className = "form-status error";
        return;
      }

      // Replace this block with Formspree, EmailJS, or your backend endpoint if desired
      formStatus.textContent = `Thanks, ${name}! Your message has been noted. You can also email directly via the address on the left.`;
      formStatus.className = "form-status success";
      contactForm.reset();
    });
  }
});