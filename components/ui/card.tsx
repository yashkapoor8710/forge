import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Card({ children, className = "", ...props }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-white/[0.07] bg-[#111114] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
