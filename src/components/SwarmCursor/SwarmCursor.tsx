import { useEffect, useRef } from "react";
import "./SwarmCursor.css";

type TrailPoint = { x: number; y: number };

type BurstParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
};

/**
 * Canvas-based swarm cursor: one responsive ring, orbiting satellites and a
 * chain of trailing particles. Pointer events never reach the canvas, so it
 * stays decorative. Coarse pointers get no effect; reduced-motion users get a
 * lighter trail without orbits, bursts or connective lines.
 */
export function SwarmCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches) return;

    let simplified = reducedMotion.matches;

    const context = canvas.getContext("2d");
    if (!context) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const pointer = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
    };
    const ring = { x: width / 2, y: height / 2 };
    const trail: TrailPoint[] = Array.from({ length: 22 }, () => ({
      x: width / 2,
      y: height / 2,
    }));
    const bursts: BurstParticle[] = [];

    let visible = false;
    let hovering = false;
    let pressed = false;
    let ringScale = 1;
    let frame = 0;

    const syncToPointer = () => {
      pointer.x = pointer.targetX;
      pointer.y = pointer.targetY;
      ring.x = pointer.targetX;
      ring.y = pointer.targetY;
      for (const point of trail) {
        point.x = pointer.targetX;
        point.y = pointer.targetY;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      if (!visible) {
        syncToPointer();
        visible = true;
        canvas.classList.add("is-active");
      }
    };

    const onPointerOver = (event: PointerEvent) => {
      const target = event.target;
      hovering =
        target instanceof Element &&
        Boolean(target.closest("a, button, [data-cursor-hover]"));
    };

    const spawnBurst = (x: number, y: number) => {
      for (let index = 0; index < 18; index += 1) {
        const angle = (Math.PI * 2 * index) / 18 + Math.random() * 0.6;
        const speed = 1.5 + Math.random() * 3;
        bursts.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          size: 1.4 + Math.random() * 2.4,
        });
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      pressed = true;
      if (!simplified) spawnBurst(event.clientX, event.clientY);
    };

    const onPointerUp = () => {
      pressed = false;
    };

    const hide = () => {
      visible = false;
      canvas.classList.remove("is-active");
    };

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      simplified = event.matches;
      if (simplified) bursts.length = 0;
    };

    const render = () => {
      frame = window.requestAnimationFrame(render);
      context.clearRect(0, 0, width, height);
      if (!visible) return;

      pointer.x += (pointer.targetX - pointer.x) * 0.4;
      pointer.y += (pointer.targetY - pointer.y) * 0.4;
      ring.x += (pointer.targetX - ring.x) * 0.16;
      ring.y += (pointer.targetY - ring.y) * 0.16;

      let leaderX = pointer.x;
      let leaderY = pointer.y;

      for (let index = 0; index < trail.length; index += 1) {
        const point = trail[index];
        const ease = Math.max(0.13, 0.32 - index * 0.012);
        point.x += (leaderX - point.x) * ease;
        point.y += (leaderY - point.y) * ease;
        leaderX = point.x;
        leaderY = point.y;
      }

      const trailCount = simplified ? 7 : trail.length;
      const targetScale = pressed ? 0.72 : hovering ? 1.75 : 1;
      ringScale += (targetScale - ringScale) * 0.18;

      if (!simplified) {
        context.beginPath();
        context.moveTo(pointer.x, pointer.y);
        for (let index = 0; index < trail.length; index += 1) {
          context.lineTo(trail[index].x, trail[index].y);
        }
        context.strokeStyle = hovering
          ? "rgba(99, 102, 241, 0.22)"
          : "rgba(99, 102, 241, 0.13)";
        context.lineWidth = 1;
        context.stroke();
      }

      for (let index = trailCount - 1; index >= 0; index -= 1) {
        const point = trail[index];
        const progress = 1 - index / trailCount;
        const radius = simplified
          ? 3.8 - (index / trailCount) * 2.9
          : 5.8 - (index / trailCount) * 4.4;

        context.beginPath();
        context.arc(point.x, point.y, Math.max(radius, 0.5), 0, Math.PI * 2);
        context.fillStyle = `rgba(99, 102, 241, ${0.05 + progress * 0.2})`;
        context.fill();
      }

      const baseRadius = (simplified ? 8 : 9.2) * ringScale;

      if (hovering) {
        context.beginPath();
        context.arc(ring.x, ring.y, baseRadius + 14, 0, Math.PI * 2);
        context.fillStyle = "rgba(99, 102, 241, 0.08)";
        context.fill();
      }

      if (!simplified) {
        const time = performance.now() / 1000;

        for (let index = 0; index < 7; index += 1) {
          const angle = time * 0.9 + (index * Math.PI * 2) / 7;
          const orbit = baseRadius + 12 + Math.sin(time * 1.8 + index) * 3.5;
          const dotRadius = 1.25 + (Math.sin(time * 2.1 + index) + 1) * 0.35;

          context.beginPath();
          context.arc(
            ring.x + Math.cos(angle) * orbit,
            ring.y + Math.sin(angle) * orbit,
            dotRadius,
            0,
            Math.PI * 2,
          );
          context.fillStyle = `rgba(99, 102, 241, ${
            0.2 + (Math.sin(time * 2.1 + index) + 1) * 0.12
          })`;
          context.fill();
        }
      }

      context.beginPath();
      context.arc(ring.x, ring.y, baseRadius + 5, 0, Math.PI * 2);
      context.strokeStyle = hovering
        ? "rgba(99, 102, 241, 0.7)"
        : "rgba(99, 102, 241, 0.42)";
      context.lineWidth = hovering ? 1.5 : 1.2;
      context.stroke();

      context.beginPath();
      context.arc(ring.x, ring.y, 2.1, 0, Math.PI * 2);
      context.fillStyle = "rgba(79, 70, 229, 0.95)";
      context.fill();

      for (let index = bursts.length - 1; index >= 0; index -= 1) {
        const particle = bursts[index];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vx *= 0.94;
        particle.vy *= 0.94;
        particle.life -= 0.035;

        if (particle.life <= 0) {
          bursts.splice(index, 1);
          continue;
        }

        context.beginPath();
        context.arc(
          particle.x,
          particle.y,
          Math.max(particle.size * particle.life, 0.3),
          0,
          Math.PI * 2,
        );
        context.fillStyle = `rgba(99, 102, 241, ${particle.life * 0.5})`;
        context.fill();
      }
    };

    frame = window.requestAnimationFrame(render);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointerover", onPointerOver, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    reducedMotion.addEventListener("change", onMotionPreferenceChange);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("resize", resize);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      reducedMotion.removeEventListener("change", onMotionPreferenceChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="swarm-cursor" aria-hidden="true" />;
}
