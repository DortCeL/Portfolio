"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  variant?: "up" | "left" | "right" | "scale" | "pop";
  delay?: number;
  once?: boolean;
  as?: "div" | "section" | "li" | "article" | "header";
};

export function Reveal({
  children,
  className = "",
  variant = "up",
  delay = 0,
  once = true,
  as: ElementTag = "div",
}: RevealProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observedElement = elementRef.current;
    if (!observedElement) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsInView(true);
          if (once) observer.unobserve(observedElement);
        } else if (!once) {
          setIsInView(false);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    observer.observe(observedElement);
    return () => observer.disconnect();
  }, [once]);

  const style = {
    ["--reveal-delay" as string]: `${delay}ms`,
  } as CSSProperties;

  return (
    <ElementTag
      ref={elementRef as never}
      className={`reveal reveal--${variant} ${isInView ? "is-in" : ""} ${className}`.trim()}
      style={style}
    >
      {children}
    </ElementTag>
  );
}
