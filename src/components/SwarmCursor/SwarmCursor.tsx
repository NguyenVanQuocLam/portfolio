import { useEffect, useRef } from "react";
import { useI18n } from "../../i18n";
import type { TranslationKey } from "../../i18n";
import "./SwarmCursor.css";

type Rgb = readonly [number, number, number];

type Point = { x: number; y: number };

type AgentSeed = {
  id: string;
  labelKey: TranslationKey;
  color: Rgb;
  offsetX: number;
  offsetY: number;
  phase: number;
  lag: number;
  scale: number;
  tokenKeys: readonly TranslationKey[];
};

type Agent = AgentSeed & {
  x: number;
  y: number;
  trail: Point[];
  pulse: number;
  nextPulse: number;
};

type BuildParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  rotation: number;
  spin: number;
  color: Rgb;
  shape: "block" | "dot";
};

type Ripple = {
  x: number;
  y: number;
  life: number;
  color: Rgb;
};

type FloatingToken = {
  x: number;
  y: number;
  life: number;
  text: string;
  color: Rgb;
};

const TAU = Math.PI * 2;
const LABEL_FONT = '600 10px Inter, "Segoe UI", system-ui, sans-serif';
const TOKEN_FONT = '600 9px Inter, "Segoe UI", system-ui, sans-serif';

const AGENT_SEEDS: readonly AgentSeed[] = [
  {
    id: "plan",
    labelKey: "swarm.plan",
    color: [99, 102, 241],
    offsetX: -62,
    offsetY: -46,
    phase: 0.2,
    lag: 0.24,
    scale: 0.9,
    tokenKeys: ["swarm.plan.scope", "swarm.plan.flow"],
  },
  {
    id: "build",
    labelKey: "swarm.build",
    color: [14, 165, 233],
    offsetX: 58,
    offsetY: -34,
    phase: 1.3,
    lag: 0.19,
    scale: 1.02,
    tokenKeys: ["swarm.build.markup", "swarm.build.grid"],
  },
  {
    id: "style",
    labelKey: "swarm.style",
    color: [16, 185, 129],
    offsetX: -52,
    offsetY: 48,
    phase: 2.5,
    lag: 0.17,
    scale: 0.88,
    tokenKeys: ["swarm.style.css", "swarm.style.scale"],
  },
  {
    id: "test",
    labelKey: "swarm.test",
    color: [245, 158, 11],
    offsetX: 62,
    offsetY: 44,
    phase: 3.7,
    lag: 0.22,
    scale: 0.9,
    tokenKeys: ["swarm.test.a11y", "swarm.test.pass"],
  },
  {
    id: "ship",
    labelKey: "swarm.ship",
    color: [236, 72, 153],
    offsetX: 4,
    offsetY: -78,
    phase: 4.9,
    lag: 0.15,
    scale: 0.82,
    tokenKeys: ["swarm.ship.build", "swarm.ship.ship"],
  },
];

const rgba = (color: Rgb, alpha: number) =>
  `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;

const rgb = (color: Rgb) => `rgb(${color[0]}, ${color[1]}, ${color[2]})`;

const randomBetween = (min: number, max: number) =>
  min + Math.random() * (max - min);

function roundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const r = Math.min(radius, width / 2, height / 2);

  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

function drawCursor(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  color: Rgb,
  alpha: number,
) {
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);

  context.beginPath();
  context.moveTo(0, 0);
  context.lineTo(0, 17.4);
  context.lineTo(4.6, 13.4);
  context.lineTo(7.4, 19.8);
  context.lineTo(10.7, 18.3);
  context.lineTo(7.9, 12);
  context.lineTo(13.7, 12);
  context.closePath();

  context.shadowColor = rgba(color, 0.35);
  context.shadowBlur = 10;
  context.fillStyle = rgba(color, alpha);
  context.fill();
  context.shadowBlur = 0;

  context.lineWidth = 1.1;
  context.strokeStyle = "rgba(255, 255, 255, 0.94)";
  context.stroke();

  context.restore();
}

function drawAgentLabel(
  context: CanvasRenderingContext2D,
  agent: Agent,
  label: string,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  context.font = LABEL_FONT;
  const textWidth = context.measureText(label).width;
  const paddingX = 7;
  const dotSize = 4;
  const gap = 5;
  const labelWidth = paddingX * 2 + dotSize + gap + textWidth;
  const labelHeight = 19;

  let left = x + 13;
  let top = y + 12;

  if (left + labelWidth > width - 8) left = x - labelWidth - 6;
  if (top + labelHeight > height - 8) top = y - labelHeight - 8;

  roundedRect(context, left, top, labelWidth, labelHeight, labelHeight / 2);
  context.fillStyle = "rgba(15, 23, 42, 0.9)";
  context.fill();
  context.strokeStyle = "rgba(255, 255, 255, 0.16)";
  context.lineWidth = 1;
  context.stroke();

  context.beginPath();
  context.arc(
    left + paddingX + dotSize / 2,
    top + labelHeight / 2,
    dotSize / 2,
    0,
    TAU,
  );
  context.fillStyle = rgb(agent.color);
  context.fill();

  context.fillStyle = "rgba(255, 255, 255, 0.9)";
  context.textBaseline = "middle";
  context.fillText(
    label,
    left + paddingX + dotSize + gap,
    top + labelHeight / 2 + 0.4,
  );
}

/**
 * Multi-cursor swarm: a small team of labelled agent cursors follows the
 * pointer, leaving individual trails. When the pointer rests, the agents
 * "work" by pulsing and emitting little UI blocks and build tokens. The
 * canvas is decorative, never receives pointer events and is disabled for
 * coarse pointers. Reduced-motion users get three calm agent cursors without
 * trails, resting pulses, build tokens or click bursts.
 */
export function SwarmCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { t } = useI18n();
  const translateRef = useRef(t);

  useEffect(() => {
    translateRef.current = t;
  }, [t]);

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
      lastMove: performance.now(),
    };

    const agents: Agent[] = AGENT_SEEDS.map((seed, index) => ({
      ...seed,
      x: pointer.x + seed.offsetX,
      y: pointer.y + seed.offsetY,
      trail: Array.from({ length: 6 }, () => ({
        x: pointer.x + seed.offsetX,
        y: pointer.y + seed.offsetY,
      })),
      pulse: 0,
      nextPulse: performance.now() + 900 + index * 620,
    }));

    const particles: BuildParticle[] = [];
    const ripples: Ripple[] = [];
    const tokens: FloatingToken[] = [];

    let visible = false;
    let hovering = false;
    let pressed = false;
    let frame = 0;

    const syncToPointer = () => {
      pointer.x = pointer.targetX;
      pointer.y = pointer.targetY;

      for (const agent of agents) {
        agent.x = pointer.targetX + agent.offsetX;
        agent.y = pointer.targetY + agent.offsetY;

        for (const point of agent.trail) {
          point.x = agent.x;
          point.y = agent.y;
        }
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.lastMove = performance.now();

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
        Boolean(
          target.closest(
            "a, button, input, textarea, select, [data-cursor-hover]",
          ),
        );
    };

    const addParticles = (
      x: number,
      y: number,
      count: number,
      color?: Rgb,
    ) => {
      for (let index = 0; index < count; index += 1) {
        const angle = Math.random() * TAU;
        const speed = randomBetween(0.7, 2.7);
        const particleColor =
          color ?? AGENT_SEEDS[Math.floor(Math.random() * AGENT_SEEDS.length)].color;

        particles.push({
          x: x + randomBetween(-7, 7),
          y: y + randomBetween(-7, 7),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.45,
          life: 1,
          decay: randomBetween(0.012, 0.028),
          size: randomBetween(2, 6.5),
          rotation: Math.random() * TAU,
          spin: randomBetween(-0.12, 0.12),
          color: particleColor,
          shape: Math.random() > 0.38 ? "block" : "dot",
        });
      }

      if (particles.length > 180) {
        particles.splice(0, particles.length - 180);
      }
    };

    const addRipple = (x: number, y: number, color: Rgb) => {
      ripples.push({ x, y, life: 1, color });
      if (ripples.length > 32) ripples.shift();
    };

    const addToken = (x: number, y: number, color: Rgb, text: string) => {
      tokens.push({
        x,
        y,
        life: 1,
        text,
        color,
      });
      if (tokens.length > 18) tokens.shift();
    };

    const pulseAgent = (agent: Agent, now: number) => {
      agent.pulse = 1;
      agent.nextPulse = now + randomBetween(2100, 4200);
      addRipple(agent.x, agent.y, agent.color);
      addParticles(agent.x, agent.y, 3, agent.color);
      const tokenKey =
        agent.tokenKeys[Math.floor(Math.random() * agent.tokenKeys.length)];
      addToken(
        agent.x + 9,
        agent.y + 12,
        agent.color,
        translateRef.current(tokenKey),
      );
    };

    const onPointerDown = (event: PointerEvent) => {
      pressed = true;

      if (simplified) return;

      addParticles(event.clientX, event.clientY, 22);
      addRipple(event.clientX, event.clientY, AGENT_SEEDS[0].color);
      addRipple(event.clientX, event.clientY, AGENT_SEEDS[1].color);

      for (const agent of agents) {
        agent.pulse = Math.max(agent.pulse, 0.85);
      }
    };

    const onPointerUp = () => {
      pressed = false;
    };

    const hide = () => {
      visible = false;
      pressed = false;
      canvas.classList.remove("is-active");
    };

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      simplified = event.matches;
      if (simplified) {
        particles.length = 0;
        ripples.length = 0;
        tokens.length = 0;
      }
    };

    const render = (now: number) => {
      frame = window.requestAnimationFrame(render);
      context.clearRect(0, 0, width, height);
      if (!visible) return;

      const time = now / 1000;
      const idle = now - pointer.lastMove > 1500;
      const spread = hovering ? 1.32 : 1;
      const wobble = simplified ? 0 : 1;

      pointer.x += (pointer.targetX - pointer.x) * 0.42;
      pointer.y += (pointer.targetY - pointer.y) * 0.42;

      for (const agent of agents) {
        const targetX =
          pointer.x +
          agent.offsetX * spread +
          Math.sin(time * 0.7 + agent.phase) * 13 * wobble +
          Math.sin(time * 1.8 + agent.phase * 2.1) * 4 * wobble;
        const targetY =
          pointer.y +
          agent.offsetY * spread +
          Math.cos(time * 0.86 + agent.phase * 1.4) * 10 * wobble;

        const lag = simplified ? 0.28 : agent.lag;
        agent.x += (targetX - agent.x) * lag;
        agent.y += (targetY - agent.y) * lag;

        agent.x = Math.min(Math.max(agent.x, 18), width - 18);
        agent.y = Math.min(Math.max(agent.y, 18), height - 18);

        let leaderX = agent.x;
        let leaderY = agent.y;

        for (const point of agent.trail) {
          point.x += (leaderX - point.x) * 0.34;
          point.y += (leaderY - point.y) * 0.34;
          leaderX = point.x;
          leaderY = point.y;
        }

        if (!simplified && idle && now > agent.nextPulse) {
          pulseAgent(agent, now);
        }
      }

      if (!simplified) {
        for (const agent of agents) {
          context.beginPath();
          context.moveTo(pointer.x, pointer.y);
          context.quadraticCurveTo(
            (pointer.x + agent.x) / 2 + (agent.offsetY > 0 ? 16 : -16),
            (pointer.y + agent.y) / 2 + (agent.offsetX > 0 ? 16 : -16),
            agent.x,
            agent.y,
          );
          context.setLineDash([2, 7]);
          context.strokeStyle = rgba(agent.color, hovering ? 0.18 : 0.1);
          context.lineWidth = 1;
          context.stroke();
        }
        context.setLineDash([]);
      }

      for (const agent of agents) {
        if (simplified) continue;

        context.beginPath();
        context.moveTo(agent.x, agent.y);
        for (const point of agent.trail) {
          context.lineTo(point.x, point.y);
        }
        context.strokeStyle = rgba(agent.color, hovering ? 0.16 : 0.09);
        context.lineWidth = 1;
        context.stroke();

        for (let index = agent.trail.length - 1; index >= 0; index -= 1) {
          const point = agent.trail[index];
          const progress = 1 - index / agent.trail.length;
          const radius = 2.8 - (index / agent.trail.length) * 2.1;

          context.beginPath();
          context.arc(
            point.x,
            point.y,
            Math.max(radius, 0.5),
            0,
            TAU,
          );
          context.fillStyle = rgba(agent.color, 0.04 + progress * 0.16);
          context.fill();
        }
      }

      for (let index = ripples.length - 1; index >= 0; index -= 1) {
        const ripple = ripples[index];
        ripple.life -= 0.035;

        if (ripple.life <= 0) {
          ripples.splice(index, 1);
          continue;
        }

        const progress = 1 - ripple.life;

        context.beginPath();
        context.arc(
          ripple.x,
          ripple.y,
          7 + progress * 30,
          0,
          TAU,
        );
        context.strokeStyle = rgba(ripple.color, ripple.life * 0.48);
        context.lineWidth = 1.2;
        context.stroke();
      }

      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vx *= 0.985;
        particle.vy += 0.012;
        particle.life -= particle.decay;
        particle.rotation += particle.spin;

        if (particle.life <= 0) {
          particles.splice(index, 1);
          continue;
        }

        context.save();
        context.translate(particle.x, particle.y);
        context.rotate(particle.rotation);
        context.fillStyle = rgba(particle.color, particle.life * 0.7);

        if (particle.shape === "block") {
          const size = Math.max(particle.size * particle.life, 1);
          roundedRect(
            context,
            -size / 2,
            -size / 2,
            size,
            size * 0.68,
            1.2,
          );
          context.fill();
        } else {
          context.beginPath();
          context.arc(
            0,
            0,
            Math.max(particle.size * 0.38 * particle.life, 0.4),
            0,
            TAU,
          );
          context.fill();
        }

        context.restore();
      }

      for (let index = tokens.length - 1; index >= 0; index -= 1) {
        const token = tokens[index];
        token.y -= 0.34;
        token.life -= 0.011;

        if (token.life <= 0) {
          tokens.splice(index, 1);
          continue;
        }

        context.font = TOKEN_FONT;
        context.textBaseline = "middle";
        context.fillStyle = rgba(token.color, token.life * 0.85);
        context.fillText(token.text, token.x, token.y);
      }

      if (!simplified) {
        context.beginPath();
        context.arc(pointer.x, pointer.y, 1.9, 0, TAU);
        context.fillStyle = "rgba(15, 23, 42, 0.35)";
        context.fill();
      }

      for (const agent of agents) {
        if (simplified && (agent.id === "style" || agent.id === "test")) {
          continue;
        }

        if (agent.pulse > 0.01) {
          const progress = 1 - agent.pulse;

          context.beginPath();
          context.arc(agent.x, agent.y, 8 + progress * 32, 0, TAU);
          context.strokeStyle = rgba(agent.color, agent.pulse * 0.4);
          context.lineWidth = 1.3;
          context.stroke();

          agent.pulse = Math.max(0, agent.pulse - 0.028);
        }

        const scale =
          agent.scale *
          (pressed ? 0.92 : hovering ? 1.08 : simplified ? 0.92 : 1);

        drawCursor(
          context,
          agent.x,
          agent.y,
          scale,
          agent.color,
          hovering ? 0.98 : 0.9,
        );
        drawAgentLabel(
          context,
          agent,
          translateRef.current(agent.labelKey),
          agent.x,
          agent.y,
          width,
          height,
        );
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
