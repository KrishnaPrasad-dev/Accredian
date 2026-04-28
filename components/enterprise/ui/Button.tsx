import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  type?: "button" | "submit" | "reset";
}

export function Button({
  children,
  href,
  className = "",
  onClick,
  variant = "primary",
  type = "button",
}: ButtonProps) {
  const baseStyles = "rounded-xl px-8 py-4 text-xl font-bold transition";
  const variantStyles =
    variant === "primary"
      ? "bg-[#2a72da] text-white shadow-md hover:bg-[#1f64c6]"
      : "bg-slate-100 text-slate-900 hover:bg-slate-200";

  if (href) {
    return (
      <a href={href} className={`inline-flex ${baseStyles} ${variantStyles} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${baseStyles} ${variantStyles} ${className}`}>
      {children}
    </button>
  );
}
