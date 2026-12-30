import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ArrowIcon from '../ArrowIcon';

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
  let label = 'Crane moving to right staging bay';

  if (t < 1.2) {
    const p = easeInOut(t / 1.2);
    trolleyX = lerp(X_CENTER, X_RIGHT, p);
    label = 'Crane moving to right staging bay';
  } else if (t < 2.2) {
    const p = easeInOut((t - 1.2) / 1.0);
    trolleyX = X_RIGHT;
    spreaderY = lerp(SPREADER_CLEAR, SPREADER_GROUND, p);
    label = 'Lowering spreader onto container';
  } else if (t < 2.6) {
    trolleyX = X_RIGHT;
    spreaderY = SPREADER_GROUND;
    locked = true;
    label = 'Engaging corner twist-locks';
  } else if (t < 3.7) {
    const p = easeInOut((t - 2.6) / 1.1);
    trolleyX = X_RIGHT;
    spreaderY = lerp(SPREADER_GROUND, SPREADER_CARRY, p);
    ochreY = spreaderY + 11;
    locked = true;
    label = 'Lifting container from right bay';
  } else if (t < 5.0) {
    const p = easeInOut((t - 3.7) / 1.3);
    trolleyX = lerp(X_RIGHT, X_CENTER, p);
    spreaderY = SPREADER_CARRY;
    ochreX = trolleyX;
    ochreY = spreaderY + 11;
    locked = true;
    label = 'Traversing container to primary stack';
  } else if (t < 6.0) {
    const p = easeInOut((t - 5.0) / 1.0);
    trolleyX = X_CENTER;
    spreaderY = lerp(SPREADER_CARRY, SPREADER_TIER2, p);
    ochreX = X_CENTER;
    ochreY = spreaderY + 11;
    locked = p < 0.92;
    label = 'Placing unit onto base container';
  } else if (t < 6.7) {
    const p = easeInOut((t - 6.0) / 0.7);
    trolleyX = X_CENTER;
    spreaderY = lerp(SPREADER_TIER2, SPREADER_CLEAR, p);
    ochreX = X_CENTER;
    ochreY = Y_TIER2;
    label = 'Moving trolley to left staging bay';
  } else if (t < 7.9) {
    const p = easeInOut((t - 6.7) / 1.2);
    trolleyX = lerp(X_CENTER, X_LEFT, p);
    ochreX = X_CENTER;
    ochreY = Y_TIER2;
    label = 'Crane moving to left staging bay';
  } else if (t < 8.9) {
    const p = easeInOut((t - 7.9) / 1.0);
    trolleyX = X_LEFT;
    spreaderY = lerp(SPREADER_CLEAR, SPREADER_GROUND, p);
    ochreX = X_CENTER;
    ochreY = Y_TIER2;
    label = 'Lowering spreader onto container';
  } else if (t < 9.3) {
    trolleyX = X_LEFT;
    spreaderY = SPREADER_GROUND;
    ochreX = X_CENTER;
    ochreY = Y_TIER2;
    locked = true;
    label = 'Engaging corner twist-locks';
  } else if (t < 10.4) {
    const p = easeInOut((t - 9.3) / 1.1);
    trolleyX = X_LEFT;
    spreaderY = lerp(SPREADER_GROUND, SPREADER_CARRY, p);
    ochreX = X_CENTER;
    ochreY = Y_TIER2;
    mossY = spreaderY + 11;
    locked = true;
    label = 'Lifting container from left bay';
  } else if (t < 11.7) {
    const p = easeInOut((t - 10.4) / 1.3);
    trolleyX = lerp(X_LEFT, X_CENTER, p);
    spreaderY = SPREADER_CARRY;
    ochreX = X_CENTER;
    ochreY = Y_TIER2;
    mossX = trolleyX;
    mossY = spreaderY + 11;
    locked = true;
    label = 'Traversing container over Tier 2';
  } else if (t < 12.6) {
    const p = easeInOut((t - 11.7) / 0.9);
    trolleyX = X_CENTER;
    spreaderY = lerp(SPREADER_CARRY, SPREADER_TIER3, p);
    ochreX = X_CENTER;
    ochreY = Y_TIER2;
    mossX = X_CENTER;
    mossY = spreaderY + 11;
    locked = p < 0.92;
    label = 'Placing modular unit on top tier';
  } else if (t < 13.3) {
    const p = easeInOut((t - 12.6) / 0.7);
    trolleyX = X_CENTER;
    spreaderY = lerp(SPREADER_TIER3, SPREADER_CLEAR, p);
    ochreX = X_CENTER;
    ochreY = Y_TIER2;
    mossX = X_CENTER;
    mossY = Y_TIER3;
    label = 'Modular container stack complete';
  } else if (t < 14.2) {
    trolleyX = X_CENTER;
    spreaderY = SPREADER_CLEAR;
    ochreX = X_CENTER;
    ochreY = Y_TIER2;
    mossX = X_CENTER;
    mossY = Y_TIER3;
    label = 'Modular container stack complete';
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
    label = 'Staging next modular units';
  }

  return { trolleyX, spreaderY, ochreX, ochreY, mossX, mossY, ochreOpacity, mossOpacity, locked, label };
}

export default function CraneSection() {
  const [craneRunning, setCraneRunning] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const craneStatusRef = useRef(null);
  const trolleyRef = useRef(null);
  const spreaderRef = useRef(null);
  const cableLeftRef = useRef(null);
  const cableRightRef = useRef(null);
  const lockLeftRef = useRef(null);
  const lockRightRef = useRef(null);
  const ochreRef = useRef(null);
  const mossRef = useRef(null);

  const elapsedMsRef = useRef(0);
  const lastFrameTimeRef = useRef(null);
  const rafIdRef = useRef(null);
  const initializedRef = useRef(false);

  function applyCraneState(state) {
    if (trolleyRef.current) {
      trolleyRef.current.setAttribute('transform', `translate(${state.trolleyX.toFixed(1)}, 0)`);
    }
    if (spreaderRef.current) {
      spreaderRef.current.setAttribute('transform', `translate(0, ${state.spreaderY.toFixed(1)})`);
    }
    if (cableLeftRef.current && cableRightRef.current) {
      cableLeftRef.current.setAttribute('y2', state.spreaderY.toFixed(1));
      cableRightRef.current.setAttribute('y2', state.spreaderY.toFixed(1));
    }
    const lockColor = state.locked ? '#24B47E' : '#C79A00';
    if (lockLeftRef.current) lockLeftRef.current.setAttribute('fill', lockColor);
    if (lockRightRef.current) lockRightRef.current.setAttribute('fill', lockColor);

    if (ochreRef.current) {
      ochreRef.current.setAttribute('transform', `translate(${state.ochreX.toFixed(1)}, ${state.ochreY.toFixed(1)})`);
      ochreRef.current.setAttribute('opacity', state.ochreOpacity.toFixed(2));
    }
    if (mossRef.current) {
      mossRef.current.setAttribute('transform', `translate(${state.mossX.toFixed(1)}, ${state.mossY.toFixed(1)})`);
      mossRef.current.setAttribute('opacity', state.mossOpacity.toFixed(2));
    }
    if (craneStatusRef.current) {
      craneStatusRef.current.textContent = state.label;
    }
  }

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!initializedRef.current) {
      initializedRef.current = true;
      if (reducedMotion) {
        elapsedMsRef.current = 13500;
        applyCraneState(computeCraneState(13500));
      } else {
        applyCraneState(computeCraneState(0));
      }
    }

    if (!craneRunning) {
      lastFrameTimeRef.current = null;
      return;
    }

    function tickCrane(now) {
      if (lastFrameTimeRef.current !== null) {
        elapsedMsRef.current += Math.min(now - lastFrameTimeRef.current, 80);
      }
      lastFrameTimeRef.current = now;
      applyCraneState(computeCraneState(elapsedMsRef.current));
      rafIdRef.current = window.requestAnimationFrame(tickCrane);
    }

    lastFrameTimeRef.current = null;
    rafIdRef.current = window.requestAnimationFrame(tickCrane);

    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [craneRunning]);

  return (
    <section className="crane-section" id="why-relypods" aria-labelledby="why-heading">
      <div className="container crane-layout">
        <div className="crane-copy">
          <h2 id="why-heading">WHY RELYPODS?</h2>
          <p className="why-subtitle">A New Brand. A Bigger Vision. Built on Experience.</p>

          <ul className="why-list">
            <li>
              <strong>Experience That Builds Confidence</strong>
              <span>Building on our experience in container sales, branding and customer requirements.</span>
            </li>
            <li>
              <strong>Solutions Beyond Containers</strong>
              <span>Expanding from standard shipping containers to customized modular spaces and industrial structures.</span>
            </li>
            <li>
              <strong>Designed Around Your Needs</strong>
              <span>Practical, flexible and cost-effective solutions tailored to individual project requirements.</span>
            </li>
            <li>
              <strong>Quality That Lasts</strong>
              <span>A commitment to structural strength, dependable materials and professional execution.</span>
            </li>
          </ul>

          <p className="crane-status" id="crane-status" ref={craneStatusRef}>
            Crane moving to right staging bay
          </p>

          <div className="crane-controls">
            <button
              type="button"
              className="btn btn-primary"
              id="btn-crane-toggle"
              aria-pressed={craneRunning}
              onClick={() => setCraneRunning((prev) => !prev)}
            >
              {craneRunning ? 'Pause animation' : 'Play animation'}
            </button>
            <Link to="/about" className="btn btn-secondary">
              <span>About RelyPods</span>
              <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className="crane-stage-frame">
          <svg
            className="crane-svg"
            viewBox="0 0 640 400"
            role="img"
            aria-labelledby="crane-svg-title"
          >
            <title id="crane-svg-title">RelyPods gantry crane placing shipping containers into modular stacks</title>
            <defs>
              <pattern id="yardBlueprint" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(4,57,57,0.08)" strokeWidth="1" />
              </pattern>
            </defs>

            <rect x="0" y="0" width="640" height="400" fill="url(#yardBlueprint)" />
            <line x1="20" y1="348" x2="620" y2="348" stroke="#043939" strokeWidth="2.2" />

            {/* Fixed Gantry Bridge & Columns */}
            <rect x="20" y="34" width="12" height="314" fill="#043939" />
            <rect x="608" y="34" width="12" height="314" fill="#043939" />
            <polygon points="32,72 64,38 32,38" fill="#6E7516" />
            <polygon points="608,72 576,38 608,38" fill="#6E7516" />
            <rect x="14" y="24" width="612" height="16" fill="#C79A00" stroke="#032222" strokeWidth="2" />
            <line x1="14" y1="40" x2="626" y2="40" stroke="#032222" strokeWidth="2" />

            {/* Yard Bay Footings */}
            <rect x="36" y="342" width="160" height="6" fill="rgba(4,57,57,0.22)" />
            <rect x="240" y="342" width="160" height="6" fill="rgba(4,57,57,0.55)" />
            <rect x="444" y="342" width="160" height="6" fill="rgba(4,57,57,0.22)" />

            {/* Base Container (Harbour Teal) */}
            <g transform="translate(244, 272)">
              <rect x="0" y="0" width="152" height="76" fill="#043939" stroke="#032222" strokeWidth="2" />
              <rect x="0" y="0" width="152" height="8" fill="#032222" />
              <rect x="0" y="68" width="152" height="8" fill="#032222" />
              <g fill="rgba(255,255,255,0.18)">
                <rect x="14" y="12" width="5" height="52" />
                <rect x="26" y="12" width="5" height="52" />
                <rect x="38" y="12" width="5" height="52" />
                <rect x="50" y="12" width="5" height="52" />
                <rect x="62" y="12" width="5" height="52" />
                <rect x="74" y="12" width="5" height="52" />
                <rect x="86" y="12" width="5" height="52" />
                <rect x="98" y="12" width="5" height="52" />
                <rect x="110" y="12" width="5" height="52" />
                <rect x="122" y="12" width="5" height="52" />
                <rect x="134" y="12" width="5" height="52" />
              </g>
              <rect x="-2" y="-2" width="10" height="10" fill="#C79A00" stroke="#032222" strokeWidth="1.5" />
              <rect x="144" y="-2" width="10" height="10" fill="#C79A00" stroke="#032222" strokeWidth="1.5" />
            </g>

            {/* Moving Container A (Ochre) */}
            <g id="crane-unit-ochre" ref={ochreRef} transform="translate(448, 272)">
              <rect x="0" y="0" width="152" height="76" fill="#C79A00" stroke="#032222" strokeWidth="2" />
              <rect x="0" y="0" width="152" height="8" fill="#8D6D00" />
              <rect x="0" y="68" width="152" height="8" fill="#8D6D00" />
              <g fill="rgba(255,255,255,0.28)">
                <rect x="14" y="12" width="5" height="52" />
                <rect x="26" y="12" width="5" height="52" />
                <rect x="38" y="12" width="5" height="52" />
                <rect x="50" y="12" width="5" height="52" />
                <rect x="62" y="12" width="5" height="52" />
                <rect x="74" y="12" width="5" height="52" />
                <rect x="86" y="12" width="5" height="52" />
                <rect x="98" y="12" width="5" height="52" />
                <rect x="110" y="12" width="5" height="52" />
                <rect x="122" y="12" width="5" height="52" />
                <rect x="134" y="12" width="5" height="52" />
              </g>
              <rect x="-2" y="-2" width="10" height="10" fill="#043939" stroke="#032222" strokeWidth="1.5" />
              <rect x="144" y="-2" width="10" height="10" fill="#043939" stroke="#032222" strokeWidth="1.5" />
            </g>

            {/* Moving Container B (Olive Moss) */}
            <g id="crane-unit-moss" ref={mossRef} transform="translate(40, 272)">
              <rect x="0" y="0" width="152" height="76" fill="#6E7516" stroke="#032222" strokeWidth="2" />
              <rect x="0" y="0" width="152" height="8" fill="#4D520D" />
              <rect x="0" y="68" width="152" height="8" fill="#4D520D" />
              <g fill="rgba(255,255,255,0.22)">
                <rect x="14" y="12" width="5" height="52" />
                <rect x="26" y="12" width="5" height="52" />
                <rect x="38" y="12" width="5" height="52" />
                <rect x="50" y="12" width="5" height="52" />
                <rect x="62" y="12" width="5" height="52" />
                <rect x="74" y="12" width="5" height="52" />
                <rect x="86" y="12" width="5" height="52" />
                <rect x="98" y="12" width="5" height="52" />
                <rect x="110" y="12" width="5" height="52" />
                <rect x="122" y="12" width="5" height="52" />
                <rect x="134" y="12" width="5" height="52" />
              </g>
              <rect x="-2" y="-2" width="10" height="10" fill="#C79A00" stroke="#032222" strokeWidth="1.5" />
              <rect x="144" y="-2" width="10" height="10" fill="#C79A00" stroke="#032222" strokeWidth="1.5" />
            </g>

            {/* Moving Trolley, Cables & Twist-Lock Spreader */}
            <g id="crane-trolley" ref={trolleyRef} transform="translate(244, 0)">
              <rect x="32" y="18" width="88" height="28" rx="2" fill="#043939" stroke="#032222" strokeWidth="2" />
              <circle cx="46" cy="40" r="5" fill="#C79A00" stroke="#032222" strokeWidth="1.5" />
              <circle cx="106" cy="40" r="5" fill="#C79A00" stroke="#032222" strokeWidth="1.5" />
              <line
                id="crane-cable-left"
                ref={cableLeftRef}
                x1="50"
                y1="46"
                x2="20"
                y2="96"
                stroke="#032222"
                strokeWidth="2"
              />
              <line
                id="crane-cable-right"
                ref={cableRightRef}
                x1="102"
                y1="46"
                x2="132"
                y2="96"
                stroke="#032222"
                strokeWidth="2"
              />
              <g id="crane-spreader" ref={spreaderRef} transform="translate(0, 96)">
                <rect x="-4" y="0" width="160" height="11" rx="1" fill="#043939" stroke="#032222" strokeWidth="1.8" />
                <rect
                  id="lock-left"
                  ref={lockLeftRef}
                  x="-2"
                  y="9"
                  width="10"
                  height="7"
                  fill="#C79A00"
                  stroke="#032222"
                  strokeWidth="1.2"
                />
                <rect
                  id="lock-right"
                  ref={lockRightRef}
                  x="144"
                  y="9"
                  width="10"
                  height="7"
                  fill="#C79A00"
                  stroke="#032222"
                  strokeWidth="1.2"
                />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
