"use client";

import { useEffect, useRef } from "react";

export default function CurtainIntro() {
  const curtainRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLSpanElement>(null);
  const rightPanelRef = useRef<HTMLSpanElement>(null);
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const animationFrame = useRef<number | null>(null);
  const openRef = useRef<() => void>(() => {});

  useEffect(() => {
    const curtain = curtainRef.current;
    const leftPanel = leftPanelRef.current;
    const rightPanel = rightPanelRef.current;
    if (!curtain || !leftPanel || !rightPanel) return;

    const activeCurtain: HTMLDivElement = curtain;
    const activeLeftPanel: HTMLSpanElement = leftPanel;
    const activeRightPanel: HTMLSpanElement = rightPanel;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      currentProgress.current = 1;
      targetProgress.current = 1;
      activeCurtain.classList.add("is-open");
      return;
    }

    function renderProgress() {
      const current = currentProgress.current;
      activeCurtain.style.setProperty("--curtain-progress", current.toFixed(3));
      activeLeftPanel.style.transform = `translate3d(${-current * 100}%, 0, 0) rotateY(${-current * 5}deg) scaleX(${1 - current * 0.025})`;
      activeRightPanel.style.transform = `translate3d(${current * 100}%, 0, 0) rotateY(${current * 5}deg) scaleX(${1 - current * 0.025})`;
      const cue = activeCurtain.querySelector<HTMLButtonElement>(".site-curtain__cue");

      if (current >= 0.995) {
        activeCurtain.classList.add("is-open");
        activeCurtain.classList.remove("is-closed");
        if (cue) {
          cue.tabIndex = -1;
          if (document.activeElement === cue) cue.blur();
        }
      } else {
        activeCurtain.classList.remove("is-open");
        activeCurtain.classList.add("is-closed");
        if (cue) cue.tabIndex = 0;
      }
    }

    function animate() {
      if (animationFrame.current !== null) return;

      const tick = () => {
        const current = currentProgress.current;
        const target = targetProgress.current;
        const next = current + (target - current) * 0.14;

        currentProgress.current = Math.abs(target - next) < 0.002 ? target : next;
        renderProgress();

        if (currentProgress.current !== targetProgress.current) {
          animationFrame.current = requestAnimationFrame(tick);
        } else {
          animationFrame.current = null;
        }
      };

      animationFrame.current = requestAnimationFrame(tick);
    }

    function setTarget(progress: number) {
      targetProgress.current = Math.max(0, Math.min(1, progress));
      animate();
    }

    openRef.current = () => setTarget(1);

    function handleWheel(event: WheelEvent) {
      if (event.deltaY > 0 && currentProgress.current < 0.995) {
        event.preventDefault();
        setTarget(targetProgress.current + Math.min(event.deltaY, 220) / 440);
      } else if (event.deltaY < 0 && window.scrollY <= 1 && currentProgress.current > 0) {
        event.preventDefault();
        setTarget(targetProgress.current - Math.min(Math.abs(event.deltaY), 220) / 440);
      }
    }

    let lastTouchY: number | null = null;

    function handleTouchStart(event: TouchEvent) {
      lastTouchY = event.touches[0]?.clientY ?? null;
    }

    function handleTouchMove(event: TouchEvent) {
      const touchY = event.touches[0]?.clientY;
      if (lastTouchY === null || touchY === undefined) return;

      const delta = lastTouchY - touchY;
      lastTouchY = touchY;

      if (delta > 0 && currentProgress.current < 0.995) {
        event.preventDefault();
        setTarget(targetProgress.current + delta / 280);
      } else if (delta < 0 && window.scrollY <= 1 && currentProgress.current > 0) {
        event.preventDefault();
        setTarget(targetProgress.current + delta / 280);
      }
    }

    let previousScrollY = window.scrollY;

    function handleScroll() {
      const scrollY = window.scrollY;
      if (scrollY > 1 && currentProgress.current < 0.995) {
        setTarget(1);
      } else if (scrollY <= 1 && previousScrollY > 1 && currentProgress.current > 0) {
        setTarget(0);
      }
      previousScrollY = scrollY;
    }

    document.addEventListener("wheel", handleWheel, { passive: false });
    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      document.removeEventListener("wheel", handleWheel);
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handleScroll);
      if (animationFrame.current !== null) cancelAnimationFrame(animationFrame.current);
    };
  }, []);

  return (
    <div ref={curtainRef} className="site-curtain is-closed">
      <span ref={leftPanelRef} className="site-curtain__panel site-curtain__panel--left" aria-hidden="true" />
      <span ref={rightPanelRef} className="site-curtain__panel site-curtain__panel--right" aria-hidden="true" />
      <span className="site-curtain__seam" aria-hidden="true" />
      <span className="site-curtain__mark mono" aria-hidden="true">FORGE</span>
      <button
        type="button"
        className="site-curtain__cue mono"
        onClick={(event) => {
          openRef.current();
          event.currentTarget.blur();
        }}
        tabIndex={0}
        aria-label="Open the Forge site"
      >
        SCROLL TO OPEN <span aria-hidden="true">↓</span>
        <small>or tap to enter</small>
      </button>
    </div>
  );
}
