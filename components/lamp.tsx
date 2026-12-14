"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";

const REST = 62;
const PULL = 26;
const TRIGGER = 18;
const MAX = 58;
const BULB = "M32.5 46c0 5-8.5 8.5-8.5 19.5a14 14 0 0 0 28 0c0-11-8.5-14.5-8.5-19.5z";
const FILAMENT = "M35.5 46.5V56l1.25-2.5L38 56l1.25-2.5L40.5 56v-9.5";

type ViewTransition = { ready: Promise<void>; finished: Promise<void> };
type TransitionDocument = Document & { startViewTransition?: (update: () => void) => ViewTransition };

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function spring(from: number) {
  return Array.from({ length: 49 }, (_, i) => (i === 48 ? 0 : from * Math.exp((-5.5 * i) / 48) * Math.cos((i / 48) * Math.PI * 7)));
}

export function Lamp() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const swing = useRef<HTMLSpanElement>(null);
  const cord = useRef<HTMLSpanElement>(null);
  const bead = useRef<HTMLSpanElement>(null);
  const glass = useRef<SVGPathElement>(null);
  const until = useRef(0);
  const drag = useRef<{ y: number; d: number; scale: number } | null>(null);
  const dragged = useRef(false);

  useEffect(() => setMounted(true), []);

  function stretch(d: number) {
    bead.current!.style.transform = `translateY(${d}px)`;
    cord.current!.style.transform = `scaleY(${(REST + d) / REST})`;
  }

  function release(from: number) {
    [bead.current!, cord.current!, swing.current!].forEach(el => {
      el.getAnimations().forEach(animation => animation.cancel());
      el.style.transform = "";
    });
    const ys = spring(from);
    const timing = { duration: 900, easing: "linear" };
    bead.current!.animate(ys.map(y => ({ transform: `translateY(${y}px)` })), timing);
    cord.current!.animate(ys.map(y => ({ transform: `scaleY(${(REST + y) / REST})` })), timing);
    const amp = Math.min(6, (4 * from) / PULL);
    swing.current!.animate(
      Array.from({ length: 41 }, (_, i) => ({ transform: `rotate(${amp * Math.exp((-3 * i) / 40) * Math.sin((i / 40) * Math.PI * 4.4)}deg)` })),
      { duration: 1500, easing: "linear" },
    );
  }

  function flip() {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    const on = next === "light";
    const apply = () => {
      root.classList.remove("light", "dark");
      root.classList.add(next);
      root.style.colorScheme = next;
      flushSync(() => setTheme(next));
      const lamp = button.current;
      if (on && lamp) {
        lamp.classList.remove("flicker");
        void lamp.offsetWidth;
        lamp.classList.add("flicker");
      }
    };
    const doc = document as TransitionDocument;
    if (reduced() || !doc.startViewTransition || !glass.current) {
      apply();
      return;
    }
    const box = glass.current.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height * 0.6;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.dataset.lights = on ? "on" : "off";
    const transition = doc.startViewTransition(apply);
    transition.ready.then(() => {
      const circles = [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`];
      root.animate(
        { clipPath: on ? circles : circles.slice().reverse() },
        {
          duration: on ? 750 : 650,
          easing: on ? "cubic-bezier(.3,.7,.25,1)" : "cubic-bezier(.55,0,.7,.55)",
          pseudoElement: on ? "::view-transition-new(root)" : "::view-transition-old(root)",
        },
      );
    }, () => {});
    transition.finished.finally(() => delete root.dataset.lights);
  }

  function pull() {
    if (performance.now() < until.current) return;
    if (reduced()) {
      flip();
      return;
    }
    until.current = performance.now() + 1000;
    const timing: KeyframeAnimationOptions = { duration: 170, easing: "cubic-bezier(.5,0,.8,.3)", fill: "forwards" };
    bead.current!.animate([{ transform: "translateY(0)" }, { transform: `translateY(${PULL}px)` }], timing);
    cord.current!.animate([{ transform: "scaleY(1)" }, { transform: `scaleY(${(REST + PULL) / REST})` }], timing).onfinish = () => {
      flip();
      release(PULL);
    };
  }

  const label = !mounted ? "Switch theme" : resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      ref={button}
      type="button"
      className="lamp"
      aria-label={label}
      onClick={() => {
        if (dragged.current) {
          dragged.current = false;
          return;
        }
        pull();
      }}
      onPointerDown={event => {
        dragged.current = false;
        if (event.button !== 0 || reduced() || performance.now() < until.current) return;
        const box = event.currentTarget;
        drag.current = { y: event.clientY, d: 0, scale: box.getBoundingClientRect().height / box.offsetHeight || 1 };
        box.setPointerCapture(event.pointerId);
      }}
      onPointerMove={event => {
        const grip = drag.current;
        if (!grip) return;
        const raw = (event.clientY - grip.y) / grip.scale;
        if (!dragged.current && raw < 4) return;
        dragged.current = true;
        grip.d = raw <= 0 ? 0 : raw < PULL ? raw : PULL + (MAX - PULL) * (1 - Math.exp(-(raw - PULL) / 40));
        stretch(grip.d);
      }}
      onPointerUp={() => {
        const grip = drag.current;
        drag.current = null;
        if (!grip || !dragged.current) return;
        until.current = performance.now() + 1000;
        if (grip.d >= TRIGGER) flip();
        release(grip.d);
      }}
      onPointerCancel={() => {
        const grip = drag.current;
        drag.current = null;
        if (grip && dragged.current) release(grip.d);
        dragged.current = false;
      }}
      onAnimationEnd={event => {
        if (event.animationName === "flicker") event.currentTarget.classList.remove("flicker");
      }}
    >
      <span ref={swing} className="lamp-swing">
        <svg className="lamp-art" width="60" height="84" viewBox="0 0 60 84" aria-hidden>
          <defs>
            <radialGradient id="lamp-glow">
              <stop offset="0" stopColor="#ffd35c" stopOpacity=".6" />
              <stop offset=".45" stopColor="#ffd35c" stopOpacity=".22" />
              <stop offset="1" stopColor="#ffd35c" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="lamp-glass" cx=".42" cy=".62" r=".75">
              <stop offset="0" stopColor="#fffbea" />
              <stop offset=".55" stopColor="#ffe38c" />
              <stop offset="1" stopColor="#f6c03a" />
            </radialGradient>
          </defs>
          <circle className="light" cx="38" cy="65" r="46" fill="url(#lamp-glow)" />
          <path className="wire" d="M38 0v28M31 35h-9.5" />
          <rect x="31" y="27" width="14" height="19" rx="2.5" fill="currentColor" />
          <path className="ridges" d="M31 37.5h14M31 41.5h14" />
          <path ref={glass} className="glass" d={BULB} />
          <path className="light" d={BULB} fill="url(#lamp-glass)" stroke="#d9a02a" strokeWidth="1.5" />
          <path className="filament" d={FILAMENT} />
          <path className="light hot" d={FILAMENT} fill="none" stroke="#ec7a0c" strokeWidth="1.3" strokeLinejoin="round" />
          <path className="light" d="M29 64a9 9 0 0 1 3.5-7.5" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span ref={cord} className="lamp-cord" />
        <span ref={bead} className="lamp-bead" />
      </span>
    </button>
  );
}
