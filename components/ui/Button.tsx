"use client";
import clsx from "clsx";
import { ComponentProps } from "react";
import { motion } from "motion/react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "pagination"
  | "default";
type ButtonSize = "sm" | "md" | "lg" | "default";

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
} & ComponentProps<typeof motion.button>;

const baseStyles =
  "disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary-900 text-white px-4 py-2",
  secondary: "border-primary-900 border text-primary-900 px-4 py-2",
  ghost: "",
  pagination: "border-grey-100 !rounded-full border",
  default: "",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-2 text-sm",
  md: "h-10 px-4",
  lg: "h-12 px-6 text-lg",
  default: "",
};

function Button({
  variant = "default",
  size = "default",
  className,
  children,
  disabled,
  isLoading,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.03 } : undefined}
      whileTap={!disabled ? { scale: 0.97 } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      disabled={disabled || isLoading}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-md font-medium",
        "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
        "disabled:pointer-events-none disabled:opacity-50",
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default Button;
