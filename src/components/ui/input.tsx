import * as React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      className={`
        w-full
        h-14
        rounded-2xl
        border
        border-white/10
        bg-white/5
        px-4
        text-white
        outline-none
        transition-all
        placeholder:text-gray-400
        focus:border-cyan-400
        focus:ring-2
        focus:ring-cyan-400/20
        ${className}
      `}
      {...props}
    />
  );
}
