"use client";

import type { MouseEvent, ReactNode } from "react";

type SmoothScrollLinkProps = {
  children: ReactNode;
  className?: string;
  href: `#${string}`;
};

const SCROLL_DURATION_MS = 1450;
const SCROLL_OFFSET_PX = 20;

function easeInOutCubic(progress: number) {
  return progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
}

export default function SmoothScrollLink({
  children,
  className,
  href,
}: SmoothScrollLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = document.querySelector<HTMLElement>(href);

    if (!target) {
      return;
    }

    event.preventDefault();

    const targetTop = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET_PX,
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: targetTop, behavior: "auto" });
      window.history.pushState(null, "", href);
      return;
    }

    const startTop = window.scrollY;
    const distance = targetTop - startTop;
    const startTime = performance.now();
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;

    root.style.scrollBehavior = "auto";
    window.history.pushState(null, "", href);

    function animate(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / SCROLL_DURATION_MS, 1);

      window.scrollTo(0, startTop + distance * easeInOutCubic(progress));

      if (progress < 1) {
        window.requestAnimationFrame(animate);
        return;
      }

      root.style.scrollBehavior = previousScrollBehavior;
    }

    window.requestAnimationFrame(animate);
  }

  return (
    <a className={className} href={href} onClick={handleClick}>
      {children}
    </a>
  );
}
