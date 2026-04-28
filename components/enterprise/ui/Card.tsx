import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <article
      className={`rounded-2xl border border-slate-200 bg-white px-5 py-7 shadow-sm ${
        hover ? "hover:shadow-md hover:border-[#2a72da]/30 transition" : ""
      } ${className}`}
    >
      {children}
    </article>
  );
}
