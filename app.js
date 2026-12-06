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

  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  // 1. Mobile Navigation Toggle (Shared across all pages)
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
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
})();
