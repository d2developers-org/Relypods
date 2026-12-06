/* ==========================================================================
   RelyPods Shared Interactive Controller
   Works across index.html and all 4 combined solution pages.
   ========================================================================== */

(() => {
  "use strict";

  const CATEGORIES = {
    shipping: {
      badge: "Division A",
      title: "Shipping Container Sales",
      description:
        "High-grade new and used shipping containers for storage, logistics, and commercial use.",
      image: "./assets/images/container-yard.jpg",
      imageAlt: "Stacked new ISO shipping containers in deep teal, olive moss, and industrial ochre",
      cropTruss: false,
      pageUrl: "containers.html",
      specs: [
        {
          label: "Standard & High Cube",
          text: "20FT GP, 40FT GP, and 40FT High Cube (HC) containers."
        },
        {
          label: "Temperature-Controlled",
          text: "20FT & 40FT Refrigerated (Reefer) containers."
        },
        {
          label: "Specialised Units",
          text: "Flat Rack, Open Top, and custom-sourced containers."
        }
      ]
    },

    fabrication: {
      badge: "Division B",
      title: "Custom Container Fabrication",
      description:
        "We convert standard shipping containers into ready-to-use, functional spaces.",
      image: "./assets/images/converted-pod.jpg",
      imageAlt: "Converted dark teal shipping container pod with open hydraulic awning",
      cropTruss: false,
      pageUrl: "custom-cabins.html",
      specs: [
        {
          label: "Workspaces",
          text: "Portable site offices, office containers, and security cabins."
        },
        {
          label: "Commercial & Living",
          text: "Container shops, cafes, homes, and custom-modified units."
        }
      ]
    },

    capsule: {
      badge: "Division C",
      title: "Capsule Houses",
      description:
        "Modern, space-efficient imported and in-house manufactured capsule homes built for quick installation.",
      image: "./assets/images/capsule-house.jpg",
      imageAlt: "Modern prefabricated capsule house with panoramic wraparound glass",
      cropTruss: false,
      pageUrl: "modular-homes.html",
      specs: [
        {
          label: "Ideal For",
          text: "Resorts, eco-tourism, farm stays, weekend retreats, and private properties."
        }
      ]
    },

    acoustic: {
      badge: "Division D",
      title: "Specialised & Acoustic Cabins",
      description:
        "Purpose-built modular enclosures engineered for specific commercial and utility needs.",
      image: "./assets/images/acoustic-cabin.jpg",
      imageAlt: "Soundproof modular acoustic cabin with timber-slat interior",
      cropTruss: false,
      pageUrl: "custom-cabins.html",
      specs: [
        {
          label: "Options",
          text: "Soundproof / acoustic cabins, sound boxes, and custom utility cabins."
        }
      ]
    },

    aframe: {
      badge: "Division E",
      title: "A-Frame Houses",
      description:
        "Striking, architectural A-frame modular homes designed for holiday stays, boutique resorts, and scenic private properties.",
      image: "./assets/images/aframe-house.jpg",
      imageAlt: "Architectural A-frame modular house with dark steel roof and glazed gable",
      cropTruss: false,
      pageUrl: "modular-homes.html",
      specs: []
    },

    warehouse: {
      badge: "Division F",
      title: "Warehouses & Industrial Sheds",
      description:
        "Heavy-duty prefabricated industrial and commercial structures built for scale and durability.",
      image: "./assets/images/warehouse-shed.jpg",
      imageAlt: "Heavy-duty prefabricated industrial warehouse and steel shed",
      cropTruss: false,
      pageUrl: "steel-structures.html",
      specs: [
        {
          label: "Solutions",
          text: "Warehouse construction, industrial sheds, commercial storage structures, and custom steel roofing."
        }
      ]
    },

    steel: {
      badge: "Division G",
      title: "Custom Steel Fabrication",
      description:
        "Precision structural and architectural steel works for residential, commercial, and industrial projects.",
      image: "./assets/images/warehouse-shed.jpg",
      imageAlt: "Exposed structural steel roof truss and custom metal canopy framework",
      cropTruss: true,
      pageUrl: "steel-structures.html",
      specs: [
        {
          label: "Capabilities",
          text: "Steel pergolas, structural frameworks, roofing structures, and custom metal fabrication."
        }
      ]
    }
  };

  const siteHeader = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navDropdown = document.querySelector(".nav-dropdown");
  const navSubtoggle = document.querySelector(".nav-subtoggle");

  // 1. Scroll-Minimize Navbar Animation & Mobile Hamburger Drawer
  function updateHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 36);
  }

  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  function closeMobileNav() {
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
      link.addEventListener("click", closeMobileNav);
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
        closeMobileNav();
      } else if (!navDropdown.contains(event.target)) {
        navDropdown.classList.remove("is-open");
        navSubtoggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMobileNav();
      }
    });
  }

  // 1b. Home Hero Full-Background Container Slideshow
  const HERO_SLIDES = [
    {
      grade: "New & Used Available",
      size: "20FT GP",
      title: "20FT General Purpose Shipping Container",
      desc: "High-grade new and used 20FT containers ready for storage, logistics, and commercial use.",
      href: "containers.html",
      linkText: "View inventory"
    },
    {
      grade: "New & Used Available",
      size: "40FT GP & 40FT HC",
      title: "40FT Standard & High Cube Containers",
      desc: "Full-length 40FT GP and extra-height 40FT High Cube (HC) containers in new and used grades.",
      href: "containers.html",
      linkText: "View 40FT options"
    },
    {
      grade: "Temperature-Controlled — New & Used",
      size: "20FT & 40FT Reefer",
      title: "Refrigerated (Reefer) Shipping Containers",
      desc: "20FT & 40FT temperature-controlled Reefer containers built for cold-chain and commercial storage.",
      href: "containers.html",
      linkText: "View Reefer units"
    },
    {
      grade: "Custom Fabrication",
      size: "20FT & 40FT Pods",
      title: "Converted Container Cafes, Offices & Homes",
      desc: "Standard shipping containers converted into portable site offices, cafes, shops, and homes.",
      href: "custom-cabins.html",
      linkText: "View custom builds"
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

  // 2. Home Page Category Switcher
  const categoryButtons = document.querySelectorAll(".category-btn");
  const categoryStage = document.getElementById("category-stage");
  const categoryImage = document.getElementById("category-image");
  const categoryBadge = document.getElementById("category-badge");
  const categoryCaption = document.getElementById("category-caption");
  const categoryTitle = document.getElementById("category-title");
  const categoryDescription = document.getElementById("category-description");
  const categorySpecs = document.getElementById("category-specs");
  const categoryPageLink = document.getElementById("category-page-link");
  const categoryCta = document.getElementById("category-cta");

  const serviceSelect = document.getElementById("service-select");
  const gradeSelect = document.getElementById("grade-select");
  const serviceChips = document.querySelectorAll(".service-chip");
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  let activeCategoryKey = "shipping";

  function syncInquiryService(serviceTitle) {
    if (serviceSelect) {
      serviceSelect.value = serviceTitle;
    }
    serviceChips.forEach((chip) => {
      chip.classList.toggle("is-selected", chip.dataset.chip === serviceTitle);
    });
  }

  function selectCategory(key, animate = true) {
    const item = CATEGORIES[key];
    if (!item) return;

    activeCategoryKey = key;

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

    if (categoryCta) {
      categoryCta.addEventListener("click", () => {
        const current = CATEGORIES[activeCategoryKey];
        if (current) {
          syncInquiryService(current.title);
        }
      });
    }

    selectCategory("shipping", false);
  }

  // 3. Containers Page: New & Used Condition Filter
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
              "Showing New high-grade shipping containers across all sizes (20FT GP, 40FT GP, 40FT HC, Reefer, and Specialised units).";
          } else if (condition === "used") {
            conditionSummary.textContent =
              "Showing inspected Used shipping containers across all sizes (20FT GP, 40FT GP, 40FT HC, Reefer, and Specialised units).";
          } else {
            conditionSummary.textContent =
              "Showing all Standard, High Cube, Temperature-Controlled, and Specialised containers available in both New and Used grades.";
          }
        }

        if (gradeSelect) {
          if (condition === "new") gradeSelect.value = "New";
          else if (condition === "used") gradeSelect.value = "Used";
          else gradeSelect.value = "Both New and Used";
        }
      });
    });
  }

  // 4. Sub-Page Unit Quote Buttons -> Pre-fill Inquiry Form
  document.querySelectorAll(".unit-quote-btn[data-unit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const unit = btn.getAttribute("data-unit");
      if (unit && serviceSelect) {
        serviceSelect.value = unit;
      }
    });
  });

  // 5. Contact Service Chips & Dropdown Sync
  serviceChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      syncInquiryService(chip.dataset.chip);
    });
  });

  if (serviceSelect) {
    serviceSelect.addEventListener("change", () => {
      syncInquiryService(serviceSelect.value);
    });
  }

  // 6. Contact Form Demo Confirmation
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const name = (formData.get("name") || "").toString().trim();
      const service = (formData.get("service") || "").toString();
      const grade = formData.get("grade") ? ` (${formData.get("grade")})` : "";
      formFeedback.textContent = `Inquiry received for ${name || "your project"} — ${service}${grade}.`;
    });
  }

  // 7. Dedicated 3D Container Pick-and-Place Animation & Drag Orbit
  const viewport3d = document.getElementById("viewport-3d");
  const scene3d = document.getElementById("scene-3d");
  const status3d = document.getElementById("stack-3d-status");
  const toggleBtn3d = document.getElementById("btn-3d-toggle");
  const resetBtn3d = document.getElementById("btn-3d-reset");

  const craneHead3d = document.getElementById("crane-head-3d");
  const spreader3d = document.getElementById("spreader-3d");
  const cableA = document.getElementById("cable-3d-a");
  const cableB = document.getElementById("cable-3d-b");
  const ochre3d = document.getElementById("box-ochre-3d");
  const moss3d = document.getElementById("box-moss-3d");

  if (viewport3d && scene3d) {
    const X_LEFT = 18;
    const X_CENTER = 172;
    const X_RIGHT = 326;

    const Y_GROUND = 202;
    const Y_TIER2 = 140;
    const Y_TIER3 = 78;

    const SPREADER_CLEAR = 42;
    const SPREADER_CARRY = 58;
    const SPREADER_GROUND = 192;
    const SPREADER_TIER2 = 130;
    const SPREADER_TIER3 = 68;
    const CYCLE_MS = 14400;

    const reducedMotion3d = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let running3d = !reducedMotion3d;
    let elapsed3d = 0;
    let lastTimestamp3d = null;
    let rafId3d = null;

    const DEFAULT_ROT_X = -16;
    const DEFAULT_ROT_Y = -24;
    let rotX = DEFAULT_ROT_X;
    let rotY = DEFAULT_ROT_Y;
    let dragging = false;
    let dragStartX = 0;
    let dragStartY = 0;

    function easeInOut(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function applySceneTransform() {
      const scale = Math.min(1, Math.max(0.64, (viewport3d.clientWidth - 24) / 510));
      scene3d.style.transform = `scale(${scale.toFixed(3)}) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg)`;
    }

    function compute3DState(ms) {
      const t = (ms % CYCLE_MS) / 1000;

      let trolleyX = X_CENTER;
      let spreaderY = SPREADER_CLEAR;
      let ochreX = X_RIGHT;
      let ochreY = Y_GROUND;
      let mossX = X_LEFT;
      let mossY = Y_GROUND;
      let ochreOpacity = 1;
      let mossOpacity = 1;
      let label = "Crane moving to right staging bay";

      if (t < 1.1) {
        const p = easeInOut(t / 1.1);
        trolleyX = lerp(X_CENTER, X_RIGHT, p);
        label = "Crane moving to right staging bay";
      } else if (t < 2.1) {
        const p = easeInOut((t - 1.1) / 1.0);
        trolleyX = X_RIGHT;
        spreaderY = lerp(SPREADER_CLEAR, SPREADER_GROUND, p);
        label = "Lowering spreader onto Ochre container";
      } else if (t < 3.2) {
        const p = easeInOut((t - 2.1) / 1.1);
        trolleyX = X_RIGHT;
        spreaderY = lerp(SPREADER_GROUND, SPREADER_CARRY, p);
        ochreY = spreaderY + 10;
        label = "Lifting Ochre container from right bay";
      } else if (t < 4.5) {
        const p = easeInOut((t - 3.2) / 1.3);
        trolleyX = lerp(X_RIGHT, X_CENTER, p);
        spreaderY = SPREADER_CARRY;
        ochreX = trolleyX;
        ochreY = spreaderY + 10;
        label = "Moving Ochre container over Teal base";
      } else if (t < 5.5) {
        const p = easeInOut((t - 4.5) / 1.0);
        trolleyX = X_CENTER;
        spreaderY = lerp(SPREADER_CARRY, SPREADER_TIER2, p);
        ochreX = X_CENTER;
        ochreY = spreaderY + 10;
        label = "Placing Tier 2 onto Harbour Teal base";
      } else if (t < 6.2) {
        const p = easeInOut((t - 5.5) / 0.7);
        trolleyX = X_CENTER;
        spreaderY = lerp(SPREADER_TIER2, SPREADER_CLEAR, p);
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        label = "Tier 2 placed — moving to left bay";
      } else if (t < 7.4) {
        const p = easeInOut((t - 6.2) / 1.2);
        trolleyX = lerp(X_CENTER, X_LEFT, p);
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        label = "Crane moving to left staging bay";
      } else if (t < 8.4) {
        const p = easeInOut((t - 7.4) / 1.0);
        trolleyX = X_LEFT;
        spreaderY = lerp(SPREADER_CLEAR, SPREADER_GROUND, p);
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        label = "Lowering spreader onto Olive Moss container";
      } else if (t < 9.5) {
        const p = easeInOut((t - 8.4) / 1.1);
        trolleyX = X_LEFT;
        spreaderY = lerp(SPREADER_GROUND, SPREADER_CARRY, p);
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        mossY = spreaderY + 10;
        label = "Lifting Olive Moss container from left bay";
      } else if (t < 10.8) {
        const p = easeInOut((t - 9.5) / 1.3);
        trolleyX = lerp(X_LEFT, X_CENTER, p);
        spreaderY = SPREADER_CARRY;
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        mossX = trolleyX;
        mossY = spreaderY + 10;
        label = "Moving Olive Moss unit over Tier 2";
      } else if (t < 11.7) {
        const p = easeInOut((t - 10.8) / 0.9);
        trolleyX = X_CENTER;
        spreaderY = lerp(SPREADER_CARRY, SPREADER_TIER3, p);
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        mossX = X_CENTER;
        mossY = spreaderY + 10;
        label = "Placing Tier 3 onto Ochre container";
      } else if (t < 12.4) {
        const p = easeInOut((t - 11.7) / 0.7);
        trolleyX = X_CENTER;
        spreaderY = lerp(SPREADER_TIER3, SPREADER_CLEAR, p);
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        mossX = X_CENTER;
        mossY = Y_TIER3;
        label = "3-tier container stack complete";
      } else if (t < 13.7) {
        trolleyX = X_CENTER;
        spreaderY = SPREADER_CLEAR;
        ochreX = X_CENTER;
        ochreY = Y_TIER2;
        mossX = X_CENTER;
        mossY = Y_TIER3;
        label = "3-tier container stack complete";
      } else {
        const p = (t - 13.7) / 0.7;
        trolleyX = X_CENTER;
        spreaderY = SPREADER_CLEAR;
        if (p < 0.5) {
          const fade = 1 - p * 2;
          ochreX = X_CENTER;
          ochreY = Y_TIER2;
          mossX = X_CENTER;
          mossY = Y_TIER3;
          ochreOpacity = fade;
          mossOpacity = fade;
        } else {
          const fade = (p - 0.5) * 2;
          ochreX = X_RIGHT;
          ochreY = Y_GROUND;
          mossX = X_LEFT;
          mossY = Y_GROUND;
          ochreOpacity = fade;
          mossOpacity = fade;
        }
        label = "Staging next containers in side bays";
      }

      return { trolleyX, spreaderY, ochreX, ochreY, mossX, mossY, ochreOpacity, mossOpacity, label };
    }

    function render3DState(state) {
      if (!craneHead3d || !spreader3d || !ochre3d || !moss3d) return;

      craneHead3d.style.transform = `translateX(${state.trolleyX.toFixed(1)}px)`;
      spreader3d.style.transform = `translateY(${state.spreaderY.toFixed(1)}px)`;

      const cableHeight = `${Math.max(8, state.spreaderY - 30).toFixed(1)}px`;
      if (cableA) cableA.style.height = cableHeight;
      if (cableB) cableB.style.height = cableHeight;

      ochre3d.style.transform = `translate3d(${state.ochreX.toFixed(1)}px, ${state.ochreY.toFixed(1)}px, 0px)`;
      ochre3d.style.opacity = state.ochreOpacity.toFixed(2);

      moss3d.style.transform = `translate3d(${state.mossX.toFixed(1)}px, ${state.mossY.toFixed(1)}px, 0px)`;
      moss3d.style.opacity = state.mossOpacity.toFixed(2);

      if (status3d) status3d.textContent = state.label;
    }

    function tick3D(now) {
      if (!running3d) {
        lastTimestamp3d = null;
        return;
      }
      if (lastTimestamp3d !== null) {
        elapsed3d += Math.min(now - lastTimestamp3d, 80);
      }
      lastTimestamp3d = now;
      render3DState(compute3DState(elapsed3d));
      rafId3d = window.requestAnimationFrame(tick3D);
    }

    function updateToggleButton() {
      if (!toggleBtn3d) return;
      toggleBtn3d.setAttribute("aria-pressed", String(running3d));
      toggleBtn3d.textContent = running3d ? "Pause animation" : "Play animation";
    }

    if (toggleBtn3d) {
      updateToggleButton();
      toggleBtn3d.addEventListener("click", () => {
        running3d = !running3d;
        updateToggleButton();
        if (running3d) {
          lastTimestamp3d = null;
          rafId3d = window.requestAnimationFrame(tick3D);
        } else if (rafId3d !== null) {
          window.cancelAnimationFrame(rafId3d);
          rafId3d = null;
        }
      });
    }

    if (resetBtn3d) {
      resetBtn3d.addEventListener("click", () => {
        rotX = DEFAULT_ROT_X;
        rotY = DEFAULT_ROT_Y;
        applySceneTransform();
      });
    }

    viewport3d.addEventListener("pointerdown", (event) => {
      dragging = true;
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      viewport3d.setPointerCapture(event.pointerId);
    });

    viewport3d.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const dx = event.clientX - dragStartX;
      const dy = event.clientY - dragStartY;
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      rotY = Math.max(-75, Math.min(75, rotY + dx * 0.45));
      rotX = Math.max(-45, Math.min(10, rotX - dy * 0.35));
      applySceneTransform();
    });

    const stopDrag = () => {
      dragging = false;
    };
    viewport3d.addEventListener("pointerup", stopDrag);
    viewport3d.addEventListener("pointercancel", stopDrag);

    window.addEventListener("resize", applySceneTransform);
    applySceneTransform();

    if (reducedMotion3d) {
      render3DState(compute3DState(13000));
    } else {
      render3DState(compute3DState(0));
      rafId3d = window.requestAnimationFrame(tick3D);
    }
  }
})();
