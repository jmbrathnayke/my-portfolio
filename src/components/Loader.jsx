import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const FLAT_CURVE = "M0,0 L1440,0 L1440,0 Q720,0 0,0 Z";
const BOWED_CURVE = "M0,0 L1440,0 L1440,0 Q720,140 0,0 Z";

export const Loader = ({ onRevealStart, onFinish }) => {
  const [isExiting, setIsExiting] = useState(false);

  const hasExitedRef = useRef(false);
  const onRevealStartRef = useRef(onRevealStart);
  const onFinishRef = useRef(onFinish);
  onRevealStartRef.current = onRevealStart;
  onFinishRef.current = onFinish;

  const triggerExit = useCallback((exitDurationMs = 860) => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;
    document.body.style.overflow = "";
    setIsExiting(true);
    onRevealStartRef.current?.();

    window.setTimeout(() => {
      onFinishRef.current?.();
    }, exitDurationMs);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document.body.style.overflow = "hidden";

    const holdTimer = window.setTimeout(
      () => triggerExit(prefersReducedMotion ? 260 : 860),
      prefersReducedMotion ? 260 : 1250
    );

    const handleKeyDown = (e) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        triggerExit(700);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(holdTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [triggerExit]);

  return (
    <motion.div
      className={`intro-veil ${isExiting ? "exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Opening Manujaya Rathnayake portfolio"
      onClick={() => triggerExit(700)}
      initial={{ y: "0%" }}
      animate={{ y: isExiting ? "-115%" : "0%" }}
      transition={{
        duration: 0.84,
        ease: [0.76, 0, 0.24, 1],
      }}
    >
      {/* Subtle atmospheric top radial light */}
      <div className="intro-ambient" aria-hidden="true" />

      {/* Center Minimalist Signature Composition */}
      <motion.div
        className="intro-center"
        animate={{
          opacity: isExiting ? 0 : 1,
          y: isExiting ? -28 : 0,
        }}
        transition={{
          duration: 0.42,
          ease: [0.4, 0, 0.2, 1],
        }}
      >
        {/* Bespoke Geometric SVG MR Monogram */}
        <div className="intro-monogram-wrap">
          <svg
            className="intro-monogram-svg"
            viewBox="0 0 72 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Subtle base hairline frame */}
            <rect
              x="4"
              y="4"
              width="64"
              height="64"
              rx="16"
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="1.2"
            />
            {/* Animated perimeter trace */}
            <motion.rect
              x="4"
              y="4"
              width="64"
              height="64"
              rx="16"
              stroke="rgba(255, 255, 255, 0.72)"
              strokeWidth="1.25"
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
            />
            {/* Letter M stroke draw */}
            <motion.path
              d="M17 49V23L26 37L35 23V49"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: 0.58,
                delay: 0.12,
                ease: [0.65, 0, 0.35, 1],
              }}
            />
            {/* Letter R stem + bowl stroke draw */}
            <motion.path
              d="M42 49V23H50C54.2 23 56 25.8 56 29.5C56 33.2 54.2 36 50 36H42"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: 0.52,
                delay: 0.28,
                ease: [0.65, 0, 0.35, 1],
              }}
            />
            {/* Letter R leg stroke draw */}
            <motion.path
              d="M49.5 36L56 49"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: 0.28,
                delay: 0.62,
                ease: [0.65, 0, 0.35, 1],
              }}
            />
          </svg>
          <span className="intro-monogram-sheen" aria-hidden="true" />
        </div>

        {/* Masked Blur-to-Sharp Editorial Wordmark */}
        <div className="intro-mask">
          <motion.h1
            className="intro-name"
            initial={{ y: "110%", opacity: 0, filter: "blur(8px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            transition={{
              duration: 0.62,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Manujaya Rathnayake
          </motion.h1>
        </div>

        {/* Expanding Precision Rule */}
        <motion.div
          className="intro-rule"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{
            duration: 0.55,
            delay: 0.42,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        {/* Whisper-Quiet Role & Domain Line */}
        <div className="intro-mask">
          <motion.p
            className="intro-tagline"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.52,
              delay: 0.52,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Associate Software Engineer
            <span className="intro-dot" aria-hidden="true">
              ·
            </span>
            manujaya.tech
          </motion.p>
        </div>
      </motion.div>

      {/* Organic Curved Bottom SVG Edge During Lift */}
      <svg
        className="intro-curve"
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          fill="#0D0D0F"
          initial={{ d: FLAT_CURVE }}
          animate={{
            d: isExiting ? [FLAT_CURVE, BOWED_CURVE, FLAT_CURVE] : FLAT_CURVE,
          }}
          transition={{
            duration: 0.84,
            times: [0, 0.45, 1],
            ease: [0.76, 0, 0.24, 1],
          }}
        />
      </svg>
    </motion.div>
  );
};
