import * as React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "default" | "secondary" | "outline";
}

export function Button({
  children,
  className = "",
  variant = "default",
  ...props
}: ButtonProps) {
  const variantStyles =
    variant === "secondary"
      ? "bg-zinc-800 text-white hover:bg-zinc-700"
      : variant === "outline"
      ? "border border-white/10 bg-white/5 text-white hover:bg-white/10"
      : "bg-cyan-500 text-black hover:opacity-90";

  return (
    <button
      className={`
        flex items-center justify-center
        rounded-2xl
        px-5
        h-14
        font-semibold
        transition-all
        duration-200
        active:scale-[0.98]
        disabled:opacity-50
        ${variantStyles}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}