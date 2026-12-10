/* ==========================================================================
   RelyPods Shared Interactive Controller
   Content aligned strictly with relypods content.docx
   ========================================================================== */

(() => {
  "use strict";

  const CATEGORIES = {
    shipping: {
      badge: "New & Used Containers",
      title: "Shipping Container Sales",
      description:
        "We supply high-grade new (one-trip) and inspected used shipping containers engineered for dependable on-site storage, freight and supply chain logistics, and commercial applications.",
      image: "./assets/images/container-20ft.jpg",
      imageAlt: "20ft and 40ft Shipping Container Sales",
      cropTruss: false,
      pageUrl: "shipping-containers.html",
      specs: [
        {
          label: "20ft General Purpose (GP)",
          text: "External: 20'0\" × 8'0\" × 8'6\" | Capacity: ~33.2 m³ (1,172 cu ft)"
        },
        {
          label: "40ft General Purpose (GP)",
          text: "External: 40'0\" × 8'0\" × 8'6\" | Capacity: ~67.7 m³ (2,390 cu ft)"
        },
        {
          label: "40ft High Cube (HC)",
          text: "External: 40'0\" × 8'0\" × 9'6\" | Capacity: ~76.4 m³ (2,700 cu ft)"
        }
      ]
    },

    reefer: {
      badge: "Cold Storage & Logistics",
      title: "Reefer Containers",
      description:
        "New (one-trip) and inspected used refrigerated containers engineered for temperature-controlled storage, perishable freight logistics, and commercial cold-chain applications.",
      image: "./assets/images/container-reefer.jpg",
      imageAlt: "Refrigerated Reefer Containers",
      cropTruss: false,
      pageUrl: "reefer-containers.html",
      specs: [
        {
          label: "20ft Reefer Container",
          text: "Internal: ~17'10\" × 7'6\" × 7'5\" | Capacity: ~28.3 m³ (1,000 cu ft)"
        },
        {
          label: "40ft Reefer Container",
          text: "Internal: ~37'11\" × 7'6\" × 7'5\" | Capacity: ~59.3 m³ (2,094 cu ft)"
        },
        {
          label: "40ft High Cube (HC) Reefer",
          text: "Internal: ~37'11\" × 7'6\" × 8'5\" | Capacity: ~67.5 m³ (2,384 cu ft)"
        }
      ]
    },

    specialized: {
      badge: "Oversized & Bulk Freight",
      title: "Specialized Containers",
      description:
        "Built for oversized, top-loaded, and bulk liquid freight, plus custom-sourced containers.",
      image: "./assets/images/container-specialised.jpg",
      imageAlt: "Specialized Open Top and Flat Rack Containers",
      cropTruss: false,
      pageUrl: "specialized-containers.html",
      specs: [
        {
          label: "Open Top",
          text: "Removable tarpaulin or hard roof for fast overhead crane loading of tall cargo."
        },
        {
          label: "Flat Rack",
          text: "Heavy-duty frame with collapsible or fixed ends for machinery, vehicles, and oversized loads."
        },
        {
          label: "Tank",
          text: "ISO-frame bulk liquid vessels for safe transport of liquids, chemicals, and food-grade fluids."
        }
      ]
    },

    fabrication: {
      badge: "Commercial, Industrial & Modular",
      title: "Custom Container Fabrication",
      description:
        "We transform standard and high-cube shipping containers into durable, turnkey structures tailored to your exact functional and aesthetic requirements.",
      image: "./assets/images/converted-pod.jpg",
      imageAlt: "Custom Container Fabrication pod",
      cropTruss: false,
      pageUrl: "services.html#custom-fabrication",
      specs: [
        {
          label: "Site Offices, Cabins & Control Rooms",
          text: "Climate-ready workspaces with insulated walls, acoustic comfort, and power distribution."
        },
        {
          label: "Retail Kiosks, Cafes & Pop-Up Spaces",
          text: "Commercial shells with serving hatches, custom cladding, lighting, and brand-ready exteriors."
        },
        {
          label: "Workshops, Labs & Modular Living",
          text: "Operational bays, staff quarters, restrooms, and compact housing pods."
        }
      ]
    },

    capsule: {
      badge: "Fast Installation",
      title: "Capsule Houses",
      description:
        "Sleek, prefabricated living and workspace pods designed for fast installation and smart space efficiency.",
      image: "./assets/images/capsule-house.jpg",
      imageAlt: "Prefabricated Capsule House",
      cropTruss: false,
      pageUrl: "capsule-houses.html",
      specs: [
        {
          label: "Eco-Resorts & Glamping",
          text: "Standout staycation units with panoramic views and minimal site disruption."
        },
        {
          label: "Compact Homes & Guest Suites",
          text: "Insulated, move-in-ready living spaces for plots, farms, or backyard expansion."
        },
        {
          label: "Private Studios & Remote Offices",
          text: "Quiet, self-contained workspaces built for quick placement."
        }
      ]
    },

    steel: {
      badge: "Structural & Architectural Steel",
      title: "Steel Fabrication",
      description:
        "Custom Steel Fabrication for A-Frame Houses, Warehouses & Industrial Sheds, Steel Pergolas, Structural Frameworks, Roofing Structures, and Custom Metal Fabrication.",
      image: "./assets/images/warehouse-shed.jpg",
      imageAlt: "Warehouses, Industrial Sheds and Steel Fabrication",
      cropTruss: false,
      pageUrl: "steel-fabrication.html",
      specs: [
        {
          label: "A-Frame Houses & Architectural Homes",
          text: "Precision steel framing for modern A-frame cabins, villas, and resort stays."
        },
        {
          label: "Warehouses & Industrial Sheds",
          text: "Durable steel sheds, logistics storage bays, factory extensions, and clear-span structures."
        },
        {
          label: "Pergolas, Frameworks & Roofing",
          text: "Steel pergolas, structural frameworks, roofing structures, and bespoke metal assemblies."
        }
      ]
    }
  };

  const siteHeader = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navDropdown = document.querySelector(".nav-dropdown");
  const navSubtoggle = document.querySelector(".nav-subtoggle");

  // 1. Scroll-Minimize Navbar Animation & Hamburger Drawer
  function updateHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 36);
  }

  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  function closeNavDrawer() {
    if (primaryNav && navToggle) {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
    if (navDropdown && navSubtoggle) {
      navDropdown.classList.remove("is-open");
      navSubtoggle.setAttribute("aria-expanded", "false");
    }
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      if (!isOpen && navDropdown && navSubtoggle) {
        navDropdown.classList.remove("is-open");
        navSubtoggle.setAttribute("aria-expanded", "false");
      }
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNavDrawer);
    });
  }

  if (navDropdown && navSubtoggle) {
    navSubtoggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = navDropdown.classList.toggle("is-open");
      navSubtoggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
      if (siteHeader && !siteHeader.contains(event.target)) {
        closeNavDrawer();
      } else if (!navDropdown.contains(event.target)) {
        navDropdown.classList.remove("is-open");
        navSubtoggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeNavDrawer();
      }
    });
  }

  // 2. Home Hero Full-Background Container Slideshow
  const HERO_SLIDES = [
    {
      grade: "New & Used",
      size: "20ft GP",
      title: "20ft General Purpose (GP)",
      desc: "Ideal for tight sites, dense cargo, and secure storage.",
      href: "shipping-containers.html",
      linkText: "View Shipping Container Sales"
    },
    {
      grade: "New & Used",
      size: "40ft GP & 40ft HC",
      title: "40ft GP & 40ft High Cube (HC)",
      desc: "Extra vertical clearance for tall cargo, racking, or commercial conversions.",
      href: "shipping-containers.html",
      linkText: "View 40ft Dimensions"
    },
    {
      grade: "New & Used",
      size: "20ft & 40ft Reefer",
      title: "Reefer Containers",
      desc: "Temperature-controlled storage, perishable freight logistics, and cold-chain applications.",
      href: "reefer-containers.html",
      linkText: "View Reefer Containers"
    },
    {
      grade: "Custom Fabrication",
      size: "20ft & 40ft Units",
      title: "Custom Container Fabrication",
      desc: "Turnkey structures for site offices, retail kiosks, cafes, workshops, and modular living.",
      href: "services.html#custom-fabrication",
      linkText: "View Custom Fabrication"
    }
  ];

  const heroSlides = document.querySelectorAll(".hero-slide");
  const slideDots = document.querySelectorAll(".slide-dot");
  const slideGradeEl = document.getElementById("hero-slide-grade");
  const slideSizeEl = document.getElementById("hero-slide-size");
  const slideTitleEl = document.getElementById("hero-slide-title");
  const slideDescEl = document.getElementById("hero-slide-desc");
  const slideLinkEl = document.getElementById("hero-slide-link");

  if (heroSlides.length > 0) {
    let activeSlideIndex = 0;
    let slideTimer = null;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function setHeroSlide(index) {
      const idx = ((index % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
      activeSlideIndex = idx;
      const data = HERO_SLIDES[idx];

      heroSlides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === idx);
      });

      slideDots.forEach((dot, i) => {
        const isCurrent = i === idx;
        dot.classList.toggle("is-active", isCurrent);
        dot.setAttribute("aria-selected", String(isCurrent));
      });

      if (slideGradeEl) slideGradeEl.textContent = data.grade;
      if (slideSizeEl) slideSizeEl.textContent = data.size;
      if (slideTitleEl) slideTitleEl.textContent = data.title;
      if (slideDescEl) slideDescEl.textContent = data.desc;
      if (slideLinkEl) {
        slideLinkEl.href = data.href;
        slideLinkEl.textContent = data.linkText;
      }
    }

    function startSlideTimer() {
      if (prefersReducedMotion) return;
      if (slideTimer !== null) window.clearInterval(slideTimer);
      slideTimer = window.setInterval(() => {
        setHeroSlide(activeSlideIndex + 1);
      }, 5200);
    }

    slideDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const targetIndex = Number(dot.dataset.slide);
        if (!Number.isNaN(targetIndex)) {
          setHeroSlide(targetIndex);
          startSlideTimer();
        }
      });
    });

    setHeroSlide(0);
    startSlideTimer();
  }

  // 3. 2D Architectural SVG Crane Pick-and-Place Animation (No 3D Scroll)
  const craneStatusEl = document.getElementById("crane-status");
  const craneToggleBtn = document.getElementById("btn-crane-toggle");
  const trolleyEl = document.getElementById("crane-trolley");
  const spreaderEl = document.getElementById("crane-spreader");
  const cableLeftEl = document.getElementById("crane-cable-left");
  const cableRightEl = document.getElementById("crane-cable-right");
  const lockLeftEl = document.getElementById("lock-left");
  const lockRightEl = document.getElementById("lock-right");
  const ochreEl = document.getElementById("crane-unit-ochre");
  const mossEl = document.getElementById("crane-unit-moss");

  if (trolleyEl && spreaderEl && ochreEl && mossEl) {
    const X_LEFT = 40;
    const X_CENTER = 244;
    const X_RIGHT = 448;
    const Y_GROUND = 272;
    const Y_TIER2 = 196;
    const Y_TIER3 = 120;

    const SPREADER_CLEAR = 66;
    const SPREADER_CARRY = 84;
    const SPREADER_GROUND = 261;
    const SPREADER_TIER2 = 185;
    const SPREADER_TIER3 = 109;
    const CYCLE_MS = 14800;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let craneRunning = !reducedMotion;
    let elapsedMs = 0;
    let lastFrameTime = null;
    let rafId = null;

    function easeInOut(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function computeCraneState(ms) {
      const t = (ms % CYCLE_MS) / 1000;
      let trolleyX = X_CENTER;
      let spreaderY = SPREADER_CLEAR;
      let ochreX = X_RIGHT;
      let ochreY = Y_GROUND;
      let mossX = X_LEFT;
      let mossY = Y_GROUND;
      let ochreOpacity = 1;
      let mossOpacity = 1;
      let locked = false;
      let label = "Crane moving to right staging bay";

      if (t < 1.2) {
        const p = easeInOut(t / 1.2);
        trolleyX = lerp(X_CENTER, X_RIGHT, p);
        label = "Crane moving to right staging bay";
      } else if (t < 2.2) {
        const p = easeInOut((t - 1.2) / 1.0);
        trolleyX = X_RIGHT;
        spreaderY = lerp(SPREADER_CLEAR, SPREADER_GROUND, p);
        label = "Lowering spreader onto container";
      } else if (t < 2.6) {
        trolleyX = X_RIGHT;
        spreaderY = SPREADER_GROUND;
        locked = true;
        label = "Engaging corner twist-locks";
      } else if (t < 3.7) {
        const p = easeInOut((t - 2.6) / 1.1);
        trolleyX = X_RIGHT;
        spreaderY = lerp(SPREADER_GROUND, SPREADER_CARRY, p);
        ochreY = spreaderY + 11;
        locked = true;
        label = "Lifting container from right bay";
      } else if (t < 5.0) {
        const p = easeInOut((t - 3.7) / 1.3);
        trolleyX = lerp(X_RIGHT, X_CENTER, p);
        spreaderY = SPREADER_CARRY;
        ochreX = trolleyX;
        ochreY = spreaderY + 11;
        locked = true;
        label = "Traversing container to primary stack";
      } else if (t < 6.0) {
        const p = easeInOut((t - 5.0) / 1.0);
        trolleyX = X_CENTER;
        spreaderY = lerp(SPREADER_CARRY, SPREADER_TIER2, p);
        ochreX = X_CENTER;
        ochreY = spreaderY + 11;
        locked = p < 0.92;
        label = "Placing unit onto base container";
      } else if (t < 6.7) {
        const p = easeInOut((t - 6.0) / 0.7);
        trolleyX = X_CENTER;
        spreaderY = lerp(SPREADER_TIER2, SPREADER_CLEAR, p);
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        label = "Moving trolley to left staging bay";
      } else if (t < 7.9) {
        const p = easeInOut((t - 6.7) / 1.2);
        trolleyX = lerp(X_CENTER, X_LEFT, p);
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        label = "Crane moving to left staging bay";
      } else if (t < 8.9) {
        const p = easeInOut((t - 7.9) / 1.0);
        trolleyX = X_LEFT;
        spreaderY = lerp(SPREADER_CLEAR, SPREADER_GROUND, p);
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        label = "Lowering spreader onto container";
      } else if (t < 9.3) {
        trolleyX = X_LEFT;
        spreaderY = SPREADER_GROUND;
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        locked = true;
        label = "Engaging corner twist-locks";
      } else if (t < 10.4) {
        const p = easeInOut((t - 9.3) / 1.1);
        trolleyX = X_LEFT;
        spreaderY = lerp(SPREADER_GROUND, SPREADER_CARRY, p);
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        mossY = spreaderY + 11;
        locked = true;
        label = "Lifting container from left bay";
      } else if (t < 11.7) {
        const p = easeInOut((t - 10.4) / 1.3);
        trolleyX = lerp(X_LEFT, X_CENTER, p);
        spreaderY = SPREADER_CARRY;
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        mossX = trolleyX;
        mossY = spreaderY + 11;
        locked = true;
        label = "Traversing container over Tier 2";
      } else if (t < 12.6) {
        const p = easeInOut((t - 11.7) / 0.9);
        trolleyX = X_CENTER;
        spreaderY = lerp(SPREADER_CARRY, SPREADER_TIER3, p);
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        mossX = X_CENTER;
        mossY = spreaderY + 11;
        locked = p < 0.92;
        label = "Placing modular unit on top tier";
      } else if (t < 13.3) {
        const p = easeInOut((t - 12.6) / 0.7);
        trolleyX = X_CENTER;
        spreaderY = lerp(SPREADER_TIER3, SPREADER_CLEAR, p);
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        mossX = X_CENTER;
        mossY = Y_TIER3;
        label = "Modular container stack complete";
      } else if (t < 14.2) {
        trolleyX = X_CENTER;
        spreaderY = SPREADER_CLEAR;
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        mossX = X_CENTER;
        mossY = Y_TIER3;
        label = "Modular container stack complete";
      } else {
        const p = (t - 14.2) / 0.6;
        trolleyX = X_CENTER;
        spreaderY = SPREADER_CLEAR;
        if (p < 0.5) {
          const fadeOut = 1 - p * 2;
          ochreX = X_CENTER;
          ochreY = Y_TIER2;
          mossX = X_CENTER;
          mossY = Y_TIER3;
          ochreOpacity = fadeOut;
          mossOpacity = fadeOut;
        } else {
          const fadeIn = (p - 0.5) * 2;
          ochreX = X_RIGHT;
          ochreY = Y_GROUND;
          mossX = X_LEFT;
          mossY = Y_GROUND;
          ochreOpacity = fadeIn;
          mossOpacity = fadeIn;
        }
        label = "Staging next modular units";
      }

      return { trolleyX, spreaderY, ochreX, ochreY, mossX, mossY, ochreOpacity, mossOpacity, locked, label };
    }

    function applyCraneState(state) {
      trolleyEl.setAttribute("transform", `translate(${state.trolleyX.toFixed(1)}, 0)`);
      spreaderEl.setAttribute("transform", `translate(0, ${state.spreaderY.toFixed(1)})`);

      if (cableLeftEl && cableRightEl) {
        cableLeftEl.setAttribute("y2", state.spreaderY.toFixed(1));
        cableRightEl.setAttribute("y2", state.spreaderY.toFixed(1));
      }

      const lockColor = state.locked ? "#24B47E" : "#C79A00";
      if (lockLeftEl) lockLeftEl.setAttribute("fill", lockColor);
      if (lockRightEl) lockRightEl.setAttribute("fill", lockColor);

      ochreEl.setAttribute("transform", `translate(${state.ochreX.toFixed(1)}, ${state.ochreY.toFixed(1)})`);
      ochreEl.setAttribute("opacity", state.ochreOpacity.toFixed(2));

      mossEl.setAttribute("transform", `translate(${state.mossX.toFixed(1)}, ${state.mossY.toFixed(1)})`);
      mossEl.setAttribute("opacity", state.mossOpacity.toFixed(2));

      if (craneStatusEl) craneStatusEl.textContent = state.label;
    }

    function tickCrane(now) {
      if (!craneRunning) {
        lastFrameTime = null;
        return;
      }
      if (lastFrameTime !== null) {
        elapsedMs += Math.min(now - lastFrameTime, 80);
      }
      lastFrameTime = now;
      applyCraneState(computeCraneState(elapsedMs));
      rafId = window.requestAnimationFrame(tickCrane);
    }

    function updateCraneToggle() {
      if (!craneToggleBtn) return;
      craneToggleBtn.setAttribute("aria-pressed", String(craneRunning));
      craneToggleBtn.textContent = craneRunning ? "Pause animation" : "Play animation";
    }

    if (craneToggleBtn) {
      updateCraneToggle();
      craneToggleBtn.addEventListener("click", () => {
        craneRunning = !craneRunning;
        updateCraneToggle();
        if (craneRunning) {
          lastFrameTime = null;
          rafId = window.requestAnimationFrame(tickCrane);
        } else if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      });
    }

    if (reducedMotion) {
      applyCraneState(computeCraneState(13500));
    } else {
      applyCraneState(computeCraneState(0));
      rafId = window.requestAnimationFrame(tickCrane);
    }
  }

  // 4. Home Page Category Switcher (OUR SERVICES)
  const categoryButtons = document.querySelectorAll(".category-btn");
  const categoryStage = document.getElementById("category-stage");
  const categoryImage = document.getElementById("category-image");
  const categoryBadge = document.getElementById("category-badge");
  const categoryCaption = document.getElementById("category-caption");
  const categoryTitle = document.getElementById("category-title");
  const categoryDescription = document.getElementById("category-description");
  const categorySpecs = document.getElementById("category-specs");
  const categoryPageLink = document.getElementById("category-page-link");

  function selectCategory(key, animate = true) {
    const item = CATEGORIES[key];
    if (!item) return;

    categoryButtons.forEach((btn) => {
      const isSelected = btn.dataset.category === key;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });

    if (categoryImage) {
      categoryImage.src = item.image;
      categoryImage.alt = item.imageAlt;
      categoryImage.classList.toggle("crop-truss", Boolean(item.cropTruss));
    }

    if (categoryBadge) categoryBadge.textContent = item.badge;
    if (categoryCaption) categoryCaption.textContent = item.title;
    if (categoryTitle) categoryTitle.textContent = item.title;
    if (categoryDescription) categoryDescription.textContent = item.description;
    if (categoryPageLink) categoryPageLink.href = item.pageUrl;

    if (categorySpecs) {
      categorySpecs.innerHTML = item.specs
        .map(
          (spec) => `
          <div class="spec-card">
            <h4>${spec.label}</h4>
            <p>${spec.text}</p>
          </div>
        `
        )
        .join("");
    }

    if (animate && categoryStage) {
      categoryStage.classList.remove("is-animating");
      void categoryStage.offsetWidth;
      categoryStage.classList.add("is-animating");
    }
  }

  if (categoryButtons.length > 0) {
    categoryButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectCategory(btn.dataset.category, true);
      });
    });

    selectCategory("shipping", false);
  }

  // 5. Shipping Containers Page: New / Used Grade Filter
  const conditionButtons = document.querySelectorAll(".condition-btn");
  const conditionSummary = document.getElementById("condition-summary");
  const gradeNewBadges = document.querySelectorAll(".grade-new");
  const gradeUsedBadges = document.querySelectorAll(".grade-used");

  if (conditionButtons.length > 0) {
    conditionButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const condition = btn.dataset.condition;

        conditionButtons.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });

        gradeNewBadges.forEach((badge) => {
          badge.classList.toggle("is-highlighted", condition === "new");
        });
        gradeUsedBadges.forEach((badge) => {
          badge.classList.toggle("is-highlighted", condition === "used");
        });

        if (conditionSummary) {
          if (condition === "new") {
            conditionSummary.textContent =
              "Showing New (one-trip) shipping containers. Standard ISO dimensions are nominal; actual measurements can vary slightly by manufacturer and build grade.";
          } else if (condition === "used") {
            conditionSummary.textContent =
              "Showing inspected Used shipping containers. Standard ISO dimensions are nominal; actual measurements can vary slightly by manufacturer and build grade.";
          } else {
            conditionSummary.textContent =
              "Standard ISO dimensions are nominal; actual measurements can vary slightly by manufacturer and build grade.";
          }
        }
      });
    });
  }

  // 6. Contact Form Demo Confirmation
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const name = (formData.get("name") || "").toString().trim();
      const service = (formData.get("service") || "").toString();
      formFeedback.textContent = `Inquiry received for ${name || "your project"} — ${service}. Call 9500307824 for direct support.`;
    });
  }
})();
