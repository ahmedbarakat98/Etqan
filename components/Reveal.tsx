'use client';
import { CSSProperties, ReactNode } from "react";
import { useInView } from "react-intersection-observer";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number; // ms, to stagger items in a list
};

export default function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  // threshold 0: a ratio threshold never fires for blocks taller than the screen.
  const { ref, inView } = useInView({
    threshold: 0,
    fallbackInView: true,
    rootMargin: "0px 0px -10% 0px",
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "show" : ""} ${className}`}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
