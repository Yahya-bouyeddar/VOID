import { type ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "ghost"
  | "outline"
  | "solid-green"
  | "cta-white"
  | "cta-ghost";

export interface ButtonProps {
  variant: ButtonVariant;
  children: ReactNode;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  size?: "sm" | "md" | "lg";
}

const commonInteraction =
  "transition-all duration-200 ease-out cursor-pointer hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-none";

const variantStyles: Record<
  ButtonVariant,
  { base: string; style?: React.CSSProperties }
> = {
  primary: {
    base:
      "flex justify-start items-center relative overflow-hidden gap-2 rounded-xl font-medium text-white bg-gradient-to-r from-green-600 to-[#0b6b3a] hover:from-green-700 hover:to-[#095a30] active:from-green-800 active:to-[#074a28] hover:shadow-md active:shadow-sm focus-visible:outline-[#16A34A] " +
      commonInteraction,
    style: {
      boxShadow:
        "0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -4px rgba(0,0,0,0.1)",
    },
  },
  secondary: {
    base:
      "flex justify-start items-center relative gap-2 rounded-xl font-medium text-slate-700 bg-white border-2 border-slate-300 hover:bg-slate-50 hover:border-slate-400 focus-visible:outline-slate-400 " +
      commonInteraction,
  },
  danger: {
    base:
      "flex justify-start items-center relative gap-2 rounded-xl font-medium text-white bg-red-600 hover:bg-red-700 active:bg-red-800 focus-visible:outline-red-600 " +
      commonInteraction,
  },
  ghost: {
    base:
      "flex justify-start items-center relative gap-2 rounded-xl font-medium text-white bg-white/10 border-2 border-white/30 backdrop-blur hover:bg-white/20 hover:border-white/50 focus-visible:outline-white " +
      commonInteraction,
  },
  outline: {
    base:
      "flex justify-center items-center relative rounded-xl font-medium text-center text-slate-700 border border-slate-300 bg-transparent hover:bg-slate-50 hover:border-slate-400 focus-visible:outline-slate-400 " +
      commonInteraction,
  },
  "solid-green": {
    base:
      "flex justify-start items-center relative gap-2 rounded-xl font-medium text-white bg-[#16A34A] hover:bg-[#15803d] active:bg-[#166534] focus-visible:outline-[#16A34A] " +
      commonInteraction,
  },
  "cta-white": {
    base:
      "flex justify-start items-center relative overflow-hidden gap-2 rounded-xl font-medium text-[#b01219] bg-white hover:bg-red-50 hover:shadow-md active:shadow-sm focus-visible:outline-red-600 " +
      commonInteraction,
    style: {
      boxShadow:
        "0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -4px rgba(0,0,0,0.1)",
    },
  },
  "cta-ghost": {
    base:
      "flex justify-start items-center relative gap-2 rounded-xl font-medium text-white bg-white/10 border-2 border-white/30 backdrop-blur hover:bg-white/20 hover:border-white/50 focus-visible:outline-white " +
      commonInteraction,
  },
};

const sizeStyles = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-6 py-3 text-base",
  lg: "h-16 px-8 pt-[17.5px] pb-[18.5px] text-lg",
  "lg-secondary": "h-16 px-[34px] pt-[17.5px] pb-[18.5px] text-lg",
};

export function Button({
  variant,
  children,
  icon,
  iconPosition = "right",
  className = "",
  size = "md",
}: ButtonProps) {
  const { base, style } = variantStyles[variant];
  const sizeClass =
    variant === "secondary" && size === "lg"
      ? sizeStyles["lg-secondary"]
      : size === "lg"
        ? sizeStyles.lg
        : size === "sm"
          ? sizeStyles.sm
          : sizeStyles.md;

  return (
    <button
      type="button"
      className={`${base} ${sizeClass} ${className}`.trim()}
      style={style}
    >
      {icon && iconPosition === "left" && (
        <span className="shrink-0 flex items-center justify-center">{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <span className="shrink-0 flex items-center justify-center">{icon}</span>
      )}
    </button>
  );
}
