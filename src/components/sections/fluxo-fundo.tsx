"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
};

const MAX_PARTICLES = 110;
const CONNECTION_DISTANCE = 120;
const CURSOR_RADIUS = 160;

export function FluxoFundo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let animationFrame: number | null = null;
    let isVisible = false;
    let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cursor = { x: 0, y: 0, active: false };
    const brandColor =
      getComputedStyle(document.documentElement).getPropertyValue("--brand-soft").trim() ||
      "#7ab8ff";

    const draw = (advance: boolean) => {
      context.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];

        if (advance) {
          particle.x += particle.speed;
          particle.y += particle.drift;

          if (cursor.active) {
            const dx = cursor.x - particle.x;
            const dy = cursor.y - particle.y;
            const distance = Math.hypot(dx, dy);
            if (distance < CURSOR_RADIUS && distance > 0) {
              const strength = 1 - distance / CURSOR_RADIUS;
              particle.x += dx * strength * 0.003;
              particle.y += dy * strength * 0.003;
            }
          }

          if (particle.x > width + particle.radius) particle.x = -particle.radius;
          if (particle.y < -particle.radius) particle.y = height + particle.radius;
          if (particle.y > height + particle.radius) particle.y = -particle.radius;
        }

        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
          if (distance < CONNECTION_DISTANCE) {
            context.globalAlpha = (1 - distance / CONNECTION_DISTANCE) * 0.28;
            context.strokeStyle = brandColor;
            context.lineWidth = 0.7 + (1 - distance / CONNECTION_DISTANCE) * 0.7;
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }

        if (cursor.active) {
          const distance = Math.hypot(cursor.x - particle.x, cursor.y - particle.y);
          if (distance < CURSOR_RADIUS) {
            context.globalAlpha = (1 - distance / CURSOR_RADIUS) * 0.45;
            context.strokeStyle = brandColor;
            context.lineWidth = 0.8 + (1 - distance / CURSOR_RADIUS) * 0.6;
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(cursor.x, cursor.y);
            context.stroke();
          }
        }

        context.globalAlpha = 0.72;
        context.fillStyle = brandColor;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }

      context.globalAlpha = 1;
    };

    const animate = () => {
      animationFrame = null;
      draw(true);
      if (isVisible && !reducedMotion) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    };

    const stopAnimation = () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    };

    const syncAnimation = () => {
      if (!isVisible || reducedMotion) {
        stopAnimation();
        if (isVisible && reducedMotion) draw(false);
        return;
      }

      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    };

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const particleCount = Math.min(
        MAX_PARTICLES,
        Math.max(8, Math.round((width * height) / 14_000)),
      );
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1 + Math.random() * 1.1,
        speed: 0.12 + Math.random() * 0.28,
        drift: (Math.random() - 0.5) * 0.08,
      }));

      if (isVisible && reducedMotion) draw(false);
    };

    const updateCursor = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      cursor.x = event.clientX - bounds.left;
      cursor.y = event.clientY - bounds.top;
      cursor.active =
        cursor.x >= 0 &&
        cursor.x <= width &&
        cursor.y >= 0 &&
        cursor.y <= height;
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") cursor.active = false;
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) cursor.active = false;
    };

    const handleBlur = () => {
      cursor.active = false;
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      syncAnimation();
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", updateCursor, { passive: true });
    window.addEventListener("pointerdown", updateCursor, { passive: true });
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    window.addEventListener("pointerout", handlePointerOut);
    window.addEventListener("blur", handleBlur);

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionPreference.addEventListener("change", handleMotionChange);

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      syncAnimation();
    });
    observer.observe(canvas);

    return () => {
      stopAnimation();
      observer.disconnect();
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", updateCursor);
      window.removeEventListener("pointerdown", updateCursor);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("blur", handleBlur);
      motionPreference.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    />
  );
}
