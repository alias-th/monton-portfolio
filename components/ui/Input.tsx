"use client";

import { ComponentProps, forwardRef } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { cva, VariantProps } from "class-variance-authority";
import { BsSearch } from "react-icons/bs";

const inputStyles = cva(
  clsx(
    "transition-colors",
    "disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none",
    "border px-3 placeholder:text-grey-500 border-grey-100",
  ),
  {
    variants: {
      variant: {
        default: "",
        primary: "rounded-sm h-full text-sm w-full",
        error: "border-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type InputProps = {
  label?: string;
  helperText?: string;
  errorText?: string;
  placeholder?: string;
} & VariantProps<typeof inputStyles> &
  ComponentProps<typeof motion.input>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      errorText,
      variant = "default",
      className,
      placeholder,
      ...props
    },
    ref,
  ) => {
    const isError = variant === "error" || Boolean(errorText);

    return (
      <div className="flex h-full flex-1 flex-col gap-4">
        {label && <label className="text-lg font-medium">{label}</label>}

        <div
          className={clsx(
            "inline-flex flex-wrap items-center gap-2",
            inputStyles({ variant: isError ? "error" : variant }),
          )}
        >
          <motion.input
            ref={ref}
            placeholder={placeholder}
            whileFocus={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={clsx(
              "w-full flex-1 bg-transparent outline-none",
              className,
            )}
            {...props}
          />

          <BsSearch className="text-grey-500" />
        </div>

        {errorText ? (
          <p className="text-destructive text-xs">{errorText}</p>
        ) : (
          helperText && (
            <p className="text-muted-foreground text-xs">{helperText}</p>
          )
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
