"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
};

function isInView(node: HTMLElement) {
  const rect = node.getBoundingClientRect();
  const nearBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 16;

  if (nearBottom && rect.top < window.innerHeight && rect.bottom > 0) {
    return true;
  }

  return rect.top < window.innerHeight * 0.78 && rect.bottom > 64;
}

export function Reveal({ children, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-visible");
      return;
    }

    const revealIfVisible = () => {
      if (isInView(node)) {
        node.classList.add("is-visible");
        return true;
      }
      return false;
    };

    if (revealIfVisible()) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.classList.add("is-visible");
          cleanup();
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -22% 0px" },
    );

    function onScroll() {
      if (revealIfVisible()) {
        cleanup();
      }
    }

    function cleanup() {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    }

    observer.observe(node);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    return () => {
      cleanup();
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={`reveal-block ${className}`.trim()}>
      {children}
    </div>
  );
}
