import { useEffect, useRef } from "react";

const createFlake = (width, height, spawnAtTop = false) => {
  const depthRoll = Math.random();
  // 3 depth layers: 0 = far, 1 = mid, 2 = near
  const layer = depthRoll < 0.45 ? 0 : depthRoll < 0.82 ? 1 : 2;
  const sizeScale = width < 640 ? 0.86 : 1;

  const radius =
    (layer === 0
      ? 1.1 + Math.random() * 0.9
      : layer === 1
      ? 2.1 + Math.random() * 1.3
      : 3.5 + Math.random() * 1.7) * sizeScale;

  const speedY =
    layer === 0
      ? 0.45 + Math.random() * 0.4
      : layer === 1
      ? 0.85 + Math.random() * 0.65
      : 1.45 + Math.random() * 0.85;

  const baseAlpha =
    layer === 0
      ? 0.25 + Math.random() * 0.2
      : layer === 1
      ? 0.42 + Math.random() * 0.24
      : 0.55 + Math.random() * 0.24;

  return {
    x: Math.random() * width,
    y: spawnAtTop ? -radius * 2 - Math.random() * 40 : Math.random() * height,
    radius,
    speedY,
    driftX: (Math.random() - 0.5) * 0.35,
    swayAmp: 0.3 + Math.random() * (layer === 2 ? 0.85 : 0.55),
    swayFreq: 0.008 + Math.random() * 0.014,
    phase: Math.random() * Math.PI * 2,
    alpha: baseAlpha,
    layer,
    isCrystal: layer >= 1 && Math.random() < 0.16,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.015,
  };
};

const drawCrystal = (ctx, x, y, r, rotation, strokeStyle, alpha) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = strokeStyle;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = Math.max(0.85, r * 0.24);
  ctx.lineCap = "round";

  const armLen = r * 1.25;
  const branchOffset = armLen * 0.55;
  const branchLen = armLen * 0.38;

  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    ctx.moveTo(0, 0);
    ctx.lineTo(cos * armLen, sin * armLen);

    const bx = cos * branchOffset;
    const by = sin * branchOffset;
    const leftAngle = angle + Math.PI / 4;
    const rightAngle = angle - Math.PI / 4;

    ctx.moveTo(bx, by);
    ctx.lineTo(
      bx + Math.cos(leftAngle) * branchLen,
      by + Math.sin(leftAngle) * branchLen
    );
    ctx.moveTo(bx, by);
    ctx.lineTo(
      bx + Math.cos(rightAngle) * branchLen,
      by + Math.sin(rightAngle) * branchLen
    );
  }
  ctx.stroke();
  ctx.restore();
};

export const Snowfall = ({ theme = "light" }) => {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    );
    if (reducedMotionQuery?.matches) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes = [];
    let animationFrameId = null;
    let lastTime = performance.now();
    let breezeTime = 0;

    const computeFlakeCount = (w, h) =>
      Math.min(115, Math.max(44, Math.floor((w * h) / 15000)));

    const resizeCanvas = (force = false) => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;

      // Ignore minor mobile URL-bar height shifts during scroll to prevent canvas flicker
      if (
        !force &&
        nextWidth === width &&
        Math.abs(nextHeight - height) < 120
      ) {
        return;
      }

      width = nextWidth;
      height = Math.max(nextHeight, window.screen?.availHeight ? Math.min(nextHeight + 80, window.screen.availHeight) : nextHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = computeFlakeCount(width, height);
      if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, false));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    resizeCanvas(true);

    const renderFrame = (now) => {
      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;
      breezeTime += 0.004 * dt;

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === "dark";
      // Gentle global wind oscillation from above
      const globalWind = Math.sin(breezeTime) * 0.28;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        f.phase += f.swayFreq * dt;
        f.y += f.speedY * dt;
        f.x += (f.driftX + globalWind + Math.sin(f.phase) * f.swayAmp) * dt;
        if (f.isCrystal) {
          f.rotation += f.rotationSpeed * dt;
        }

        // Respawn at the top when falling below the viewport
        if (f.y - f.radius * 2 > height) {
          flakes[i] = createFlake(width, height, true);
          continue;
        }

        // Horizontal wrap-around
        if (f.x > width + f.radius * 2) {
          f.x = -f.radius * 2;
        } else if (f.x < -f.radius * 2) {
          f.x = width + f.radius * 2;
        }

        const alpha = isDark ? f.alpha : f.alpha * 0.85;

        if (f.isCrystal) {
          const strokeColor = isDark
            ? "rgba(255, 255, 255, 0.95)"
            : "rgba(116, 134, 158, 0.9)";
          drawCrystal(ctx, f.x, f.y, f.radius, f.rotation, strokeColor, alpha);
        } else if (f.layer === 2) {
          // Soft bokeh radial gradient for foreground snowflakes
          const grad = ctx.createRadialGradient(
            f.x,
            f.y,
            0,
            f.x,
            f.y,
            f.radius * 1.35
          );
          if (isDark) {
            grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
            grad.addColorStop(0.55, `rgba(240, 246, 255, ${alpha * 0.65})`);
            grad.addColorStop(1, "rgba(255, 255, 255, 0)");
          } else {
            grad.addColorStop(0, `rgba(115, 132, 156, ${alpha})`);
            grad.addColorStop(0.6, `rgba(148, 163, 184, ${alpha * 0.6})`);
            grad.addColorStop(1, "rgba(148, 163, 184, 0)");
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 1.35, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = isDark
            ? `rgba(255, 255, 255, ${alpha})`
            : `rgba(124, 140, 163, ${alpha})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (animationFrameId !== null) return;
      lastTime = performance.now();
      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (!reducedMotionQuery?.matches) {
        startLoop();
      }
    };

    const handleMotionPreferenceChange = (e) => {
      if (e.matches) {
        stopLoop();
        ctx.clearRect(0, 0, width, height);
      } else {
        startLoop();
      }
    };

    const handleResize = () => resizeCanvas(false);

    startLoop();
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery?.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      stopLoop();
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery?.removeEventListener(
        "change",
        handleMotionPreferenceChange
      );
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />;
};
