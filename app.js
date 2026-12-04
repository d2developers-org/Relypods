/* ==========================================================================
   RelyPods Interactive Demo Controller
   Structured cleanly with declarative data objects for easy React migration.
   ========================================================================== */

(() => {
  "use strict";

  const STAGE_MODES = {
    crane: {
      title: "Crane picking Ochre unit from right bay",
      dimensionLabel: "Side-bay pickup & multi-tier corner-cast stacking"
    },
    pod: {
      title: "Custom Conversion — Hydraulic Canopy & Glazed Pod",
      dimensionLabel: "Reinforced cutout + hydraulic awning span"
    },
    capsule: {
      title: "Capsule House — Panoramic Modular Retreat",
      dimensionLabel: "Elevated pier-mounted capsule frame"
    },
    warehouse: {
      title: "Warehouses & Sheds — Wide-Span Steel Truss",
      dimensionLabel: "Multi-bay structural portal frame"
    }
  };

  const SERVICES = {
    shipping: {
      badge: "Division A",
      title: "Shipping Container Sales",
      summary:
        "High-grade new and used shipping containers for storage, logistics, and commercial use.",
      selectValue: "Shipping Container Sales",
      note: "New one-trip and inspected used units stocked for rapid dispatch.",
      photo: "./assets/images/container-yard.jpg",
      photoAlt: "Stacked new ISO shipping containers in deep teal, olive moss, and industrial ochre",
      photoCaption: "Real build reference — ISO Container Fleet",
      specs: [
        {
          heading: "Standard & High Cube",
          detail: "20FT GP, 40FT GP, and 40FT High Cube (HC) containers."
        },
        {
          heading: "Temperature-Controlled",
          detail: "20FT & 40FT Refrigerated (Reefer) containers for cold-chain storage."
        },
        {
          heading: "Specialised Units",
          detail: "Flat Rack, Open Top, and custom-sourced containers."
        }
      ],
      svg: `
        <svg viewBox="0 0 520 220" role="img" aria-label="Shipping container structural elevation">
          <line x1="28" y1="186" x2="492" y2="186" stroke="#043939" stroke-width="2"/>
          <rect x="64" y="48" width="236" height="138" fill="#043939" stroke="#032222" stroke-width="2"/>
          <g fill="rgba(255,255,255,0.18)">
            <rect x="82" y="62" width="7" height="110"/>
            <rect x="98" y="62" width="7" height="110"/>
            <rect x="114" y="62" width="7" height="110"/>
            <rect x="130" y="62" width="7" height="110"/>
            <rect x="146" y="62" width="7" height="110"/>
            <rect x="162" y="62" width="7" height="110"/>
            <rect x="178" y="62" width="7" height="110"/>
            <rect x="194" y="62" width="7" height="110"/>
            <rect x="210" y="62" width="7" height="110"/>
            <rect x="226" y="62" width="7" height="110"/>
            <rect x="242" y="62" width="7" height="110"/>
            <rect x="258" y="62" width="7" height="110"/>
          </g>
          <rect x="60" y="44" width="12" height="12" fill="#C79A00" stroke="#032222" stroke-width="1.5"/>
          <rect x="292" y="44" width="12" height="12" fill="#C79A00" stroke="#032222" stroke-width="1.5"/>
          <rect x="318" y="58" width="140" height="128" fill="#EDF0EC" stroke="#043939" stroke-width="2"/>
          <rect x="330" y="70" width="44" height="58" fill="#6E7516" stroke="#032222" stroke-width="1.5"/>
          <path class="anim-reefer-flow" d="M 386 86 Q 406 76 426 86 T 450 86" fill="none" stroke="#043939" stroke-width="2" stroke-dasharray="6 4"/>
          <path class="anim-reefer-flow" d="M 386 106 Q 406 96 426 106 T 450 106" fill="none" stroke="#043939" stroke-width="2" stroke-dasharray="6 4"/>
          <path class="anim-reefer-flow" d="M 386 126 Q 406 116 426 126 T 450 126" fill="none" stroke="#043939" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="182" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="#043939">20FT / 40FT HC Dry Shell</text>
          <text x="388" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="#6E7516">Reefer Cold Unit</text>
        </svg>
      `
    },

    fabrication: {
      badge: "Division B",
      title: "Custom Container Fabrication",
      summary:
        "We convert standard shipping containers into ready-to-use, functional spaces.",
      selectValue: "Custom Container Fabrication",
      note: "Delivered pre-wired, insulated, and glazed for immediate site operation.",
      photo: "./assets/images/converted-pod.jpg",
      photoAlt: "Converted dark teal shipping container cafe and modular office pod with lifted hydraulic awning",
      photoCaption: "Real build reference — Converted Cafe & Office Pod",
      specs: [
        {
          heading: "Workspaces",
          detail: "Portable site offices, office containers, and security cabins."
        },
        {
          heading: "Commercial & Living",
          detail: "Container shops, cafes, homes, and custom-modified units."
        }
      ],
      svg: `
        <svg viewBox="0 0 520 220" role="img" aria-label="Custom container cafe and office conversion">
          <line x1="28" y1="186" x2="492" y2="186" stroke="#043939" stroke-width="2"/>
          <rect x="86" y="48" width="348" height="138" fill="#043939" stroke="#032222" stroke-width="2"/>
          <rect x="114" y="76" width="188" height="92" fill="#FFE9A3" stroke="#032222" stroke-width="2"/>
          <rect x="114" y="136" width="188" height="12" fill="#6E7516"/>
          <line x1="208" y1="76" x2="208" y2="168" stroke="#032222" stroke-width="2"/>
          <polygon class="anim-hatch-lift" points="110,76 306,76 318,50 98,50" fill="#C79A00" stroke="#032222" stroke-width="2"/>
          <rect x="332" y="72" width="70" height="114" fill="#6E7516" stroke="#032222" stroke-width="2"/>
          <rect x="346" y="88" width="42" height="48" fill="#D7EFEF" stroke="#032222" stroke-width="1.5"/>
          <text x="260" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="#043939">Hydraulic Serving Hatch + Insulated Office Bay</text>
        </svg>
      `
    },

    capsule: {
      badge: "Division C",
      title: "Capsule Houses",
      summary:
        "Modern, space-efficient imported and in-house manufactured capsule homes built for quick installation.",
      selectValue: "Capsule Houses",
      note: "Crane-set onto minimal pier foundations with panoramic glazing.",
      photo: "./assets/images/capsule-house.jpg",
      photoAlt: "Prefabricated capsule house with curved metallic shell and panoramic wraparound glass",
      photoCaption: "Real build reference — Panoramic Capsule Retreat",
      specs: [
        {
          heading: "Ideal For",
          detail: "Resorts, eco-tourism, farm stays, weekend retreats, and private properties."
        },
        {
          heading: "Deployment Speed",
          detail: "Factory-finished shell engineered for rapid crane placement and hookup."
        }
      ],
      svg: `
        <svg viewBox="0 0 520 220" role="img" aria-label="Capsule house panoramic elevation">
          <line x1="28" y1="186" x2="492" y2="186" stroke="#043939" stroke-width="2"/>
          <rect x="132" y="170" width="22" height="16" fill="#043939"/>
          <rect x="366" y="170" width="22" height="16" fill="#043939"/>
          <rect x="74" y="48" width="372" height="124" rx="40" fill="#EDF0EC" stroke="#043939" stroke-width="2.5"/>
          <rect x="86" y="58" width="348" height="104" rx="32" fill="#043939"/>
          <rect x="114" y="72" width="212" height="76" rx="14" fill="#FFE9A3" stroke="#C79A00" stroke-width="2"/>
          <polygon class="capsule-glint" points="130,74 162,74 146,146 114,146" fill="rgba(255,255,255,0.4)"/>
          <rect x="342" y="80" width="66" height="68" rx="10" fill="#6E7516" stroke="#C79A00" stroke-width="1.5"/>
          <rect x="172" y="38" width="176" height="8" rx="2" fill="#6E7516"/>
          <text x="260" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="#043939">Aerodynamic Capsule Shell with Panoramic Glazing</text>
        </svg>
      `
    },

    acoustic: {
      badge: "Division D",
      title: "Specialised & Acoustic Cabins",
      summary:
        "Purpose-built modular enclosures engineered for specific commercial and utility needs.",
      selectValue: "Specialised & Acoustic Cabins",
      note: "Multi-layer insulated wall assemblies reduce external and equipment noise.",
      photo: "./assets/images/acoustic-cabin.jpg",
      photoAlt: "Soundproof acoustic modular office cabin with dark steel exterior and timber-slat interior",
      photoCaption: "Real build reference — Acoustic Studio Pod",
      specs: [
        {
          heading: "Options",
          detail: "Soundproof / acoustic cabins, sound boxes, and custom utility cabins."
        },
        {
          heading: "Acoustic Core",
          detail: "Double-wall steel framing, high-density absorption layers, and sealed glazing."
        }
      ],
      svg: `
        <svg viewBox="0 0 520 220" role="img" aria-label="Acoustic cabin dampening diagram">
          <line x1="28" y1="186" x2="492" y2="186" stroke="#043939" stroke-width="2"/>
          <path class="anim-acoustic-wave" d="M 62 82 Q 74 112 62 142" fill="none" stroke="#C79A00" stroke-width="3" stroke-linecap="round"/>
          <path class="anim-acoustic-wave-delay" d="M 80 70 Q 98 112 80 154" fill="none" stroke="#C79A00" stroke-width="3" stroke-linecap="round"/>
          <path class="anim-acoustic-wave" d="M 98 58 Q 122 112 98 166" fill="none" stroke="#C79A00" stroke-width="3" stroke-linecap="round"/>
          <rect x="148" y="48" width="224" height="138" fill="#043939" stroke="#032222" stroke-width="2.5"/>
          <rect x="164" y="64" width="192" height="106" fill="#6E7516" stroke="#C79A00" stroke-width="2"/>
          <rect x="180" y="78" width="160" height="78" fill="#EDF0EC" stroke="#032222" stroke-width="1.5"/>
          <line x1="204" y1="117" x2="316" y2="117" stroke="#043939" stroke-width="2.5"/>
          <circle cx="260" cy="117" r="5" fill="#043939"/>
          <text x="260" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="#043939">Double-Wall Acoustic Core — Exterior Noise Dampened</text>
        </svg>
      `
    },

    aframe: {
      badge: "Division E",
      title: "A-Frame Houses",
      summary:
        "Striking, architectural A-frame modular homes designed for holiday stays, boutique resorts, and scenic private properties.",
      selectValue: "A-Frame Houses",
      note: "Steep pitched structural steel framing paired with double-height gable glazing.",
      photo: "./assets/images/aframe-house.jpg",
      photoAlt: "Modular A-frame house with standing-seam steel roof and double-height glazed gable",
      photoCaption: "Real build reference — Architectural A-Frame Retreat",
      specs: [
        {
          heading: "Applications",
          detail: "Holiday stays, boutique resorts, and scenic private properties."
        },
        {
          heading: "Architectural Profile",
          detail: "Steep A-truss silhouette engineered for wind uplift, rain shedding, and loft space."
        }
      ],
      svg: `
        <svg viewBox="0 0 520 220" role="img" aria-label="A-frame modular house elevation">
          <line x1="28" y1="186" x2="492" y2="186" stroke="#043939" stroke-width="2"/>
          <rect x="128" y="172" width="264" height="14" fill="#6E7516" stroke="#032222" stroke-width="1.5"/>
          <polygon points="260,32 138,172 382,172" fill="#043939" stroke="#032222" stroke-width="2.5"/>
          <polygon class="anim-beam-rise" points="260,54 166,170 354,170" fill="#FFE9A3" stroke="#C79A00" stroke-width="2"/>
          <line x1="208" y1="118" x2="312" y2="118" stroke="#032222" stroke-width="3"/>
          <line x1="260" y1="54" x2="260" y2="170" stroke="#032222" stroke-width="2.5"/>
          <rect x="224" y="126" width="32" height="44" fill="#6E7516" stroke="#032222" stroke-width="1.5"/>
          <text x="260" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="#043939">Pitched Steel A-Truss with Mezzanine Loft</text>
        </svg>
      `
    },

    warehouse: {
      badge: "Division F",
      title: "Warehouses & Industrial Sheds",
      summary:
        "Heavy-duty prefabricated industrial and commercial structures built for scale and durability.",
      selectValue: "Warehouses & Industrial Sheds",
      note: "Clear-span steel portal frames fabricated for logistics and manufacturing footprints.",
      photo: "./assets/images/warehouse-shed.jpg",
      photoAlt: "Prefabricated clear-span steel warehouse with roller shutter bays and canopy truss",
      photoCaption: "Real build reference — Clear-Span Industrial Warehouse",
      specs: [
        {
          heading: "Solutions",
          detail: "Warehouse construction, industrial sheds, commercial storage structures, and custom steel roofing."
        },
        {
          heading: "Structural Span",
          detail: "Modular multi-bay columns, purlins, and weather-sealed sheet cladding."
        }
      ],
      svg: `
        <svg viewBox="0 0 520 220" role="img" aria-label="Warehouse steel shed portal elevation">
          <line x1="28" y1="186" x2="492" y2="186" stroke="#043939" stroke-width="2"/>
          <rect x="66" y="78" width="388" height="108" fill="#EDF0EC" stroke="#043939" stroke-width="2"/>
          <rect x="66" y="78" width="12" height="108" fill="#043939"/>
          <rect x="190" y="78" width="10" height="108" fill="#043939"/>
          <rect x="318" y="78" width="10" height="108" fill="#043939"/>
          <rect x="442" y="78" width="12" height="108" fill="#043939"/>
          <rect x="96" y="108" width="76" height="78" fill="#6E7516" stroke="#032222" stroke-width="1.5"/>
          <rect x="218" y="108" width="82" height="78" fill="#6E7516" stroke="#032222" stroke-width="1.5"/>
          <rect x="348" y="114" width="76" height="42" fill="#D7EFEF" stroke="#043939" stroke-width="1.5"/>
          <polygon points="52,80 260,30 468,80" fill="#C79A00" stroke="#032222" stroke-width="2"/>
          <polyline points="96,76 140,56 184,76 222,42 260,76 298,42 336,76 380,56 424,76" fill="none" stroke="#043939" stroke-width="1.8"/>
          <text x="260" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="#043939">Prefabricated Clear-Span Portal Shed</text>
        </svg>
      `
    },

    steel: {
      badge: "Division G",
      title: "Custom Steel Fabrication",
      summary:
        "Precision structural and architectural steel works for residential, commercial, and industrial projects.",
      selectValue: "Custom Steel Fabrication",
      note: "Fabricated to architectural drawings with protective industrial coatings.",
      photo: "./assets/images/warehouse-shed.jpg",
      photoAlt: "Exposed structural steel roof truss and cantilevered loading canopy",
      photoCaption: "Real build reference — Structural Steel Truss & Canopy",
      specs: [
        {
          heading: "Capabilities",
          detail: "Steel pergolas, structural frameworks, roofing structures, and custom metal fabrication."
        },
        {
          heading: "Finish & Precision",
          detail: "Clean welded joints, louver assemblies, and corrosion-resistant primers."
        }
      ],
      svg: `
        <svg viewBox="0 0 520 220" role="img" aria-label="Custom steel pergola and structural framework">
          <line x1="28" y1="186" x2="492" y2="186" stroke="#043939" stroke-width="2"/>
          <rect x="96" y="64" width="14" height="122" fill="#043939"/>
          <rect x="410" y="64" width="14" height="122" fill="#043939"/>
          <rect x="82" y="54" width="356" height="16" fill="#043939"/>
          <rect class="anim-louver-tilt" x="132" y="56" width="22" height="12" fill="#C79A00" stroke="#032222" stroke-width="1"/>
          <rect class="anim-louver-tilt" x="174" y="56" width="22" height="12" fill="#C79A00" stroke="#032222" stroke-width="1"/>
          <rect class="anim-louver-tilt" x="216" y="56" width="22" height="12" fill="#C79A00" stroke="#032222" stroke-width="1"/>
          <rect class="anim-louver-tilt" x="258" y="56" width="22" height="12" fill="#C79A00" stroke="#032222" stroke-width="1"/>
          <rect class="anim-louver-tilt" x="300" y="56" width="22" height="12" fill="#C79A00" stroke="#032222" stroke-width="1"/>
          <rect class="anim-louver-tilt" x="342" y="56" width="22" height="12" fill="#C79A00" stroke="#032222" stroke-width="1"/>
          <polygon points="110,70 142,70 110,102" fill="#6E7516"/>
          <polygon points="410,70 378,70 410,102" fill="#6E7516"/>
          <text x="260" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="#043939">Architectural Steel Pergola &amp; Welded Gussets</text>
        </svg>
      `
    }
  };

  // DOM References
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  const stageCanvas = document.getElementById("hero-stage-canvas");
  const stageTitle = document.getElementById("hero-stage-title");
  const stageDimText = document.getElementById("svg-dim-width");
  const stageTabs = document.querySelectorAll(".stage-tab");
  const playBtn = document.getElementById("hero-play-btn");

  // Crane SVG Elements
  const trolleyEl = document.getElementById("crane-trolley");
  const spreaderEl = document.getElementById("crane-spreader");
  const cableLeftEl = document.getElementById("crane-cable-left");
  const cableRightEl = document.getElementById("crane-cable-right");
  const lockLeftEl = document.getElementById("lock-left");
  const lockRightEl = document.getElementById("lock-right");
  const ochreEl = document.getElementById("crane-unit-ochre");
  const mossEl = document.getElementById("crane-unit-moss");

  // Solutions Bay Elements
  const bayTriggers = document.querySelectorAll(".bay-trigger");
  const bayPhoto = document.getElementById("bay-photo");
  const bayPhotoCaption = document.getElementById("bay-photo-caption");
  const bayVisualPanel = document.getElementById("bay-visual-panel");
  const bayBadge = document.getElementById("bay-badge");
  const bayTitle = document.getElementById("bay-title");
  const baySummary = document.getElementById("bay-summary");
  const baySpecs = document.getElementById("bay-specs");
  const bayNote = document.getElementById("bay-note");
  const bayQuoteCta = document.getElementById("bay-quote-cta");

  const serviceSelect = document.getElementById("service-select");
  const inquiryForm = document.getElementById("inquiry-form");
  const formFeedback = document.getElementById("form-feedback");

  // 1. Mobile Navigation Toggle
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

  // 2. Gantry Crane Pick-and-Stack Choreography (requestAnimationFrame)
  const X_LEFT = 40;
  const X_CENTER = 244;
  const X_RIGHT = 448;

  const Y_GROUND = 278;
  const Y_TIER2 = 202;
  const Y_TIER3 = 126;

  const SPREADER_CLEAR = 72;
  const SPREADER_CARRY = 90; // container sits at y = 101 (bottom 177 clears Tier 2 top 202)
  const SPREADER_GROUND = 267; // 278 - 11
  const SPREADER_TIER2 = 191; // 202 - 11
  const SPREADER_TIER3 = 115; // 126 - 11
  const CYCLE_MS = 14800;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeStageMode = "crane";
  let craneRunning = !prefersReducedMotion;
  let craneElapsedMs = 0;
  let lastFrameTime = null;
  let rafId = null;

  function easeInOut(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function computeCraneFrame(ms) {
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
    let label = "Crane picking Ochre unit from right bay";

    if (t < 1.2) {
      // Glide Center -> Right
      const p = easeInOut(t / 1.2);
      trolleyX = lerp(X_CENTER, X_RIGHT, p);
      spreaderY = SPREADER_CLEAR;
      label = "Moving trolley to right staging bay";
    } else if (t < 2.2) {
      // Lower spreader onto Ochre unit
      const p = easeInOut((t - 1.2) / 1.0);
      trolleyX = X_RIGHT;
      spreaderY = lerp(SPREADER_CLEAR, SPREADER_GROUND, p);
      label = "Lowering spreader onto Ochre unit";
    } else if (t < 2.6) {
      // Lock twist-locks
      trolleyX = X_RIGHT;
      spreaderY = SPREADER_GROUND;
      locked = true;
      label = "Twist-locks engaged on Ochre unit";
    } else if (t < 3.7) {
      // Hoist Ochre unit up
      const p = easeInOut((t - 2.6) / 1.1);
      trolleyX = X_RIGHT;
      spreaderY = lerp(SPREADER_GROUND, SPREADER_CARRY, p);
      ochreY = spreaderY + 11;
      locked = true;
      label = "Hoisting Ochre unit from right bay";
    } else if (t < 5.0) {
      // Traverse Right -> Center carrying Ochre
      const p = easeInOut((t - 3.7) / 1.3);
      trolleyX = lerp(X_RIGHT, X_CENTER, p);
      spreaderY = SPREADER_CARRY;
      ochreX = trolleyX;
      ochreY = spreaderY + 11;
      locked = true;
      label = "Traversing Ochre unit over base container";
    } else if (t < 6.0) {
      // Lower Ochre onto Base container (Tier 2)
      const p = easeInOut((t - 5.0) / 1.0);
      trolleyX = X_CENTER;
      spreaderY = lerp(SPREADER_CARRY, SPREADER_TIER2, p);
      ochreX = X_CENTER;
      ochreY = spreaderY + 11;
      locked = p < 0.92;
      label = "Stacking Ochre unit onto base container";
    } else if (t < 6.7) {
      // Retract spreader clear
      const p = easeInOut((t - 6.0) / 0.7);
      trolleyX = X_CENTER;
      spreaderY = lerp(SPREADER_TIER2, SPREADER_CLEAR, p);
      ochreX = X_CENTER;
      ochreY = Y_TIER2;
      label = "Tier 2 locked — moving to left bay";
    } else if (t < 7.9) {
      // Glide Center -> Left
      const p = easeInOut((t - 6.7) / 1.2);
      trolleyX = lerp(X_CENTER, X_LEFT, p);
      spreaderY = SPREADER_CLEAR;
      ochreX = X_CENTER;
      ochreY = Y_TIER2;
      label = "Moving trolley to left staging bay";
    } else if (t < 8.9) {
      // Lower spreader onto Olive Moss unit
      const p = easeInOut((t - 7.9) / 1.0);
      trolleyX = X_LEFT;
      spreaderY = lerp(SPREADER_CLEAR, SPREADER_GROUND, p);
      ochreX = X_CENTER;
      ochreY = Y_TIER2;
      label = "Lowering spreader onto Olive Moss unit";
    } else if (t < 9.3) {
      // Lock twist-locks
      trolleyX = X_LEFT;
      spreaderY = SPREADER_GROUND;
      ochreX = X_CENTER;
      ochreY = Y_TIER2;
      locked = true;
      label = "Twist-locks engaged on Olive Moss unit";
    } else if (t < 10.4) {
      // Hoist Moss unit up
      const p = easeInOut((t - 9.3) / 1.1);
      trolleyX = X_LEFT;
      spreaderY = lerp(SPREADER_GROUND, SPREADER_CARRY, p);
      ochreX = X_CENTER;
      ochreY = Y_TIER2;
      mossY = spreaderY + 11;
      locked = true;
      label = "Hoisting Olive Moss unit from left bay";
    } else if (t < 11.7) {
      // Traverse Left -> Center carrying Moss
      const p = easeInOut((t - 10.4) / 1.3);
      trolleyX = lerp(X_LEFT, X_CENTER, p);
      spreaderY = SPREADER_CARRY;
      ochreX = X_CENTER;
      ochreY = Y_TIER2;
      mossX = trolleyX;
      mossY = spreaderY + 11;
      locked = true;
      label = "Traversing Moss unit over Tier 2 stack";
    } else if (t < 12.6) {
      // Lower Moss onto Ochre (Tier 3)
      const p = easeInOut((t - 11.7) / 0.9);
      trolleyX = X_CENTER;
      spreaderY = lerp(SPREADER_CARRY, SPREADER_TIER3, p);
      ochreX = X_CENTER;
      ochreY = Y_TIER2;
      mossX = X_CENTER;
      mossY = spreaderY + 11;
      locked = p < 0.92;
      label = "Placing Tier 3 onto Ochre container";
    } else if (t < 13.3) {
      // Retract spreader clear above Tier 3
      const p = easeInOut((t - 12.6) / 0.7);
      trolleyX = X_CENTER;
      spreaderY = lerp(SPREADER_TIER3, SPREADER_CLEAR, p);
      ochreX = X_CENTER;
      ochreY = Y_TIER2;
      mossX = X_CENTER;
      mossY = Y_TIER3;
      label = "3-tier modular container stack complete";
    } else if (t < 14.2) {
      // Showcase completed 3-tier stack
      trolleyX = X_CENTER;
      spreaderY = SPREADER_CLEAR;
      ochreX = X_CENTER;
      ochreY = Y_TIER2;
      mossX = X_CENTER;
      mossY = Y_TIER3;
      label = "3-tier modular container stack complete";
    } else {
      // Smooth fade reset back to side staging bays for next cycle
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
      label = "Staging next modular units in side bays";
    }

    return {
      trolleyX,
      spreaderY,
      ochreX,
      ochreY,
      mossX,
      mossY,
      ochreOpacity,
      mossOpacity,
      locked,
      label
    };
  }

  function applyCraneFrame(state) {
    if (!trolleyEl || !spreaderEl || !ochreEl || !mossEl) return;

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

    if (activeStageMode === "crane" && stageTitle) {
      stageTitle.textContent = state.label;
    }
  }

  function tickCrane(now) {
    if (!craneRunning || activeStageMode !== "crane") {
      lastFrameTime = null;
      return;
    }

    if (lastFrameTime !== null) {
      craneElapsedMs += Math.min(now - lastFrameTime, 80);
    }
    lastFrameTime = now;

    applyCraneFrame(computeCraneFrame(craneElapsedMs));
    rafId = window.requestAnimationFrame(tickCrane);
  }

  function startCraneLoop() {
    stopCraneLoop();
    if (!craneRunning || activeStageMode !== "crane") return;
    lastFrameTime = null;
    rafId = window.requestAnimationFrame(tickCrane);
  }

  function stopCraneLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastFrameTime = null;
  }

  function updatePlayButton() {
    if (!playBtn) return;
    if (activeStageMode !== "crane") {
      playBtn.hidden = true;
      return;
    }
    playBtn.hidden = false;
    playBtn.setAttribute("aria-pressed", String(craneRunning));
    playBtn.textContent = craneRunning ? "Crane: Running" : "Crane: Paused";
  }

  function setHeroStage(modeId) {
    const mode = STAGE_MODES[modeId];
    if (!mode || !stageCanvas) return;

    activeStageMode = modeId;
    stageCanvas.setAttribute("data-mode", modeId);

    if (stageTitle) stageTitle.textContent = mode.title;
    if (stageDimText) stageDimText.textContent = mode.dimensionLabel;

    stageTabs.forEach((tab) => {
      const match = tab.dataset.stage === modeId;
      tab.classList.toggle("is-active", match);
      tab.setAttribute("aria-selected", String(match));
    });

    updatePlayButton();
    if (modeId === "crane" && craneRunning) {
      startCraneLoop();
    } else {
      stopCraneLoop();
    }
  }

  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setHeroStage(tab.dataset.stage);
    });
  });

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      craneRunning = !craneRunning;
      updatePlayButton();
      if (craneRunning) {
        startCraneLoop();
      } else {
        stopCraneLoop();
      }
    });
  }

  // Initialize crane pose (completed 3-tier stack if reduced motion, live loop otherwise)
  if (prefersReducedMotion) {
    applyCraneFrame(computeCraneFrame(13500));
  } else {
    applyCraneFrame(computeCraneFrame(0));
  }
  setHeroStage("crane");

  // 3. Solutions Bay Matrix Switcher
  let activeServiceKey = "shipping";

  function renderServiceBay(serviceKey) {
    const service = SERVICES[serviceKey];
    if (!service) return;

    activeServiceKey = serviceKey;

    bayTriggers.forEach((btn) => {
      const isSelected = btn.dataset.service === serviceKey;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });

    if (bayPhoto) {
      bayPhoto.src = service.photo;
      bayPhoto.alt = service.photoAlt;
    }
    if (bayPhotoCaption) bayPhotoCaption.textContent = service.photoCaption;
    if (bayVisualPanel) bayVisualPanel.innerHTML = service.svg;
    if (bayBadge) bayBadge.textContent = service.badge;
    if (bayTitle) bayTitle.textContent = service.title;
    if (baySummary) baySummary.textContent = service.summary;
    if (bayNote) bayNote.textContent = service.note;

    if (baySpecs) {
      baySpecs.innerHTML = service.specs
        .map(
          (spec) => `
          <div class="spec-cell">
            <h4>${spec.heading}</h4>
            <p>${spec.detail}</p>
          </div>
        `
        )
        .join("");
    }
  }

  bayTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      renderServiceBay(btn.dataset.service);
    });
  });

  // Pre-fill Inquiry Form from active bay CTA
  if (bayQuoteCta && serviceSelect) {
    bayQuoteCta.addEventListener("click", () => {
      const current = SERVICES[activeServiceKey];
      if (current) {
        serviceSelect.value = current.selectValue;
      }
    });
  }

  // Build Tiles & Footer quick-jump links to specific service bays
  document.querySelectorAll("[data-jump]").forEach((link) => {
    link.addEventListener("click", () => {
      const key = link.getAttribute("data-jump");
      if (key && SERVICES[key]) {
        renderServiceBay(key);
      }
    });
  });

  renderServiceBay("shipping");

  // 4. Demo Inquiry Form Confirmation
  if (inquiryForm && formFeedback) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(inquiryForm);
      const name = (formData.get("name") || "").toString().trim();
      const service = (formData.get("service") || "").toString();
      const scale = (formData.get("scale") || "").toString();

      formFeedback.textContent = `Brief prepared for ${name || "your project"}: ${service} (${scale}). Ready to connect to your React backend.`;
    });
  }
})();
