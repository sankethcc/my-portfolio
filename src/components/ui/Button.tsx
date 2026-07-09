"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "gradient";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  className?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  href,
  target = "_blank",
  className = "",
  children,
  ...props
}) => {
  const baseStyle =
    "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-indigo/50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

  const sizeStyles = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variantStyles = {
    primary: "bg-white text-black hover:bg-neutral-200 shadow-lg shadow-white/5 border border-white/20",
    secondary: "bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/25 backdrop-blur-md",
    ghost: "bg-transparent text-neutral-400 hover:text-white hover:bg-white/5",
    gradient: "bg-gradient-to-r from-accent-indigo via-blue-600 to-accent-cyan text-white hover:opacity-95 shadow-lg shadow-accent-indigo/25 border border-indigo-400/20",
  };

  const combinedStyles = `${baseStyle} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  const buttonContent = (
    <motion.span
      className="flex items-center gap-2 justify-center"
      whileHover={{ y: -1 }}
      whileTap={{ y: 1 }}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <Link href={href} target={target} className="inline-block" rel="noopener noreferrer">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={combinedStyles}
        >
          {buttonContent}
        </motion.div>
      </Link>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={combinedStyles}
      {...(props as any)}
    >
      {buttonContent}
    </motion.button>
  );
};
export default Button;
