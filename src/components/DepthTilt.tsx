"use client";

import type { PointerEvent, ReactNode } from "react";

export default function DepthTilt({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  function setTilt(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));

    event.currentTarget.style.setProperty("--depth-tilt-x", `${((0.5 - y) * 5).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--depth-tilt-y", `${((x - 0.5) * 7).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--depth-light-x", `${(x * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty("--depth-light-y", `${(y * 100).toFixed(1)}%`);
  }

  function resetTilt(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--depth-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--depth-tilt-y", "0deg");
    event.currentTarget.style.setProperty("--depth-light-x", "50%");
    event.currentTarget.style.setProperty("--depth-light-y", "50%");
  }

  return (
    <div
      className={`depth-tilt ${className}`.trim()}
      onPointerEnter={setTilt}
      onPointerMove={setTilt}
      onPointerLeave={resetTilt}
    >
      {children}
    </div>
  );
}
