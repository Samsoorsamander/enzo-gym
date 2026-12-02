"use client";

import { motion } from "motion/react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cx } from "@/lib/utils";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "ghost";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  fullWidth?: boolean;
  className?: string;
};

type ButtonAsButton = CommonProps & {
  href?: undefined;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
};

type ButtonAsLink = CommonProps & {
  href: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function isExternal(href: string) {
  return (
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  );
}

export function Button({
  children,
  variant = "primary",
  fullWidth,
  className,
  ...props
}: ButtonProps) {
  const classNames = cx(
    styles.button,
    styles[variant],
    fullWidth && styles.full,
    className,
  );

  if ("href" in props && props.href) {
    const { href, onClick } = props;
    if (isExternal(href)) {
      return (
        <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
          <a href={href} className={classNames} onClick={onClick}>
            {children}
          </a>
        </motion.div>
      );
    }
    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
        <Link href={href} className={classNames} onClick={onClick}>
          {children}
        </Link>
      </motion.div>
    );
  }

  const { type = "button", disabled, onClick } = props as ButtonAsButton;

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classNames}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
}
