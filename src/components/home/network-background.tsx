"use client";

import { useEffect, useRef } from "react";

type Curve = {
  startX: number;
  startY: number;
  controlX1: number;
  controlY1: number;
  controlX2: number;
  controlY2: number;
  endX: number;
  endY: number;
};

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const drawingCanvas = canvas as HTMLCanvasElement;
    const drawingContext = context as CanvasRenderingContext2D;

    const emitters = [0.28, 0.5, 0.72];
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let animationId = 0;
    let isSmallViewport = window.matchMedia("(max-width: 600px)").matches;

    const trails = Array.from({ length: 270 }, (_, index) => ({
      emitter: index % emitters.length,
      branch: Math.random(),
      spread: (Math.random() - 0.5) * 1.8,
      opacity: 0.12 + Math.random() * 0.48,
      thickness: 0.35 + Math.random() * 0.9,
    }));
    const particles = Array.from({ length: 260 }, () => ({
      emitter: Math.floor(Math.random() * emitters.length),
      branch: Math.random(),
      progress: Math.random(),
      speed: 0.001 + Math.random() * 0.002,
      size: 0.5 + Math.random() * 1.7,
    }));
    const bits = Array.from({ length: 260 }, () => ({
      x: 0.68 + Math.random() * 0.32,
      y: Math.random(),
      value: Math.random() > 0.5 ? "1" : "0",
      alpha: 0.08 + Math.random() * 0.2,
    }));

    function curveFor(emitter: number, branch: number, spread: number): Curve {
      const startX = width * 0.49;
      const startY = height * emitters[emitter];
      const direction = (branch - 0.5) * height * 0.95;

      return {
        startX,
        startY,
        controlX1: width * 0.59,
        controlY1: startY + spread * height * 0.07,
        controlX2: width * (0.75 + branch * 0.08),
        controlY2: startY + direction * 0.8,
        endX: width * 1.04,
        endY: startY + direction + spread * height * 0.12,
      };
    }

    function pointOnCurve(curve: Curve, position: number) {
      const inverse = 1 - position;
      return {
        x:
          inverse ** 3 * curve.startX +
          3 * inverse ** 2 * position * curve.controlX1 +
          3 * inverse * position ** 2 * curve.controlX2 +
          position ** 3 * curve.endX,
        y:
          inverse ** 3 * curve.startY +
          3 * inverse ** 2 * position * curve.controlY1 +
          3 * inverse * position ** 2 * curve.controlY2 +
          position ** 3 * curve.endY,
      };
    }

    function resize() {
      isSmallViewport = window.matchMedia("(max-width: 600px)").matches;
      const dpr = Math.min(window.devicePixelRatio || 1, isSmallViewport ? 1.25 : 1.5);
      width = drawingCanvas.clientWidth;
      height = drawingCanvas.clientHeight;
      drawingCanvas.width = Math.round(width * dpr);
      drawingCanvas.height = Math.round(height * dpr);
      drawingContext.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (motionPreference.matches) draw();
    }

    function draw() {
      drawingContext.clearRect(0, 0, width, height);
      drawingContext.strokeStyle = "rgba(255,255,255,0.035)";
      drawingContext.lineWidth = 1;
      for (let x = 0; x < width; x += 55) {
        drawingContext.beginPath();
        drawingContext.moveTo(x, 0);
        drawingContext.lineTo(x, height);
        drawingContext.stroke();
      }
      for (let y = 0; y < height; y += 55) {
        drawingContext.beginPath();
        drawingContext.moveTo(0, y);
        drawingContext.lineTo(width, y);
        drawingContext.stroke();
      }

      drawingContext.save();
      drawingContext.font = "11px monospace";
      const bitCount = isSmallViewport ? 36 : bits.length;
      for (let index = 0; index < bitCount; index++) {
        const bit = bits[index];
        drawingContext.fillStyle = `rgba(220,130,255,${bit.alpha})`;
        drawingContext.fillText(bit.value, width * bit.x, height * bit.y);
      }
      drawingContext.restore();

      const trailCount = isSmallViewport ? 48 : trails.length;
      for (let index = 0; index < trailCount; index++) {
        const trail = trails[index];
        const curve = curveFor(trail.emitter, trail.branch, trail.spread);
        drawingContext.beginPath();
        drawingContext.moveTo(curve.startX, curve.startY);
        drawingContext.bezierCurveTo(
          curve.controlX1,
          curve.controlY1,
          curve.controlX2,
          curve.controlY2,
          curve.endX,
          curve.endY,
        );
        const gradient = drawingContext.createLinearGradient(
          curve.startX,
          curve.startY,
          curve.endX,
          curve.endY,
        );
        gradient.addColorStop(0, `rgba(255,75,225,${trail.opacity})`);
        gradient.addColorStop(0.45, `rgba(218,65,255,${trail.opacity * 0.7})`);
        gradient.addColorStop(1, "rgba(145,65,255,0.015)");
        drawingContext.strokeStyle = gradient;
        drawingContext.lineWidth = trail.thickness;
        drawingContext.stroke();
      }

      const particleCount = isSmallViewport ? 36 : particles.length;
      for (let index = 0; index < particleCount; index++) {
        const particle = particles[index];
        particle.progress = (particle.progress + particle.speed) % 1;
        const point = pointOnCurve(
          curveFor(particle.emitter, particle.branch, (particle.branch - 0.5) * 1.8),
          particle.progress,
        );
        drawingContext.beginPath();
        drawingContext.arc(point.x, point.y, particle.size, 0, Math.PI * 2);
        drawingContext.fillStyle = `rgba(255,190,255,${Math.sin(particle.progress * Math.PI)})`;
        drawingContext.shadowBlur = 14;
        drawingContext.shadowColor = "#ed70ff";
        drawingContext.fill();
        drawingContext.shadowBlur = 0;
      }

      emitters.forEach((position, index) => {
        const x = width * 0.49;
        const y = height * position;
        const pulse = 1 + Math.sin(frame * 0.035 + index) * 0.18;
        const glow = drawingContext.createRadialGradient(x, y, 0, x, y, 95 * pulse);
        glow.addColorStop(0, "rgba(255,90,235,0.38)");
        glow.addColorStop(0.25, "rgba(220,55,255,0.18)");
        glow.addColorStop(1, "rgba(180,45,255,0)");
        drawingContext.fillStyle = glow;
        drawingContext.beginPath();
        drawingContext.arc(x, y, 95 * pulse, 0, Math.PI * 2);
        drawingContext.fill();
        drawingContext.beginPath();
        drawingContext.arc(x, y, 5 * pulse, 0, Math.PI * 2);
        drawingContext.fillStyle = "#f5b8ff";
        drawingContext.shadowBlur = 24;
        drawingContext.shadowColor = "#ec50ff";
        drawingContext.fill();
        drawingContext.shadowBlur = 0;
      });

      frame++;
      if (!motionPreference.matches && !document.hidden) {
        animationId = requestAnimationFrame(draw);
      }
    }

    function handleMotionPreferenceChange() {
      cancelAnimationFrame(animationId);
      draw();
    }

    function handleVisibilityChange() {
      if (document.hidden) cancelAnimationFrame(animationId);
      else if (!motionPreference.matches) {
        cancelAnimationFrame(animationId);
        draw();
      }
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionPreference.removeEventListener("change", handleMotionPreferenceChange);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
