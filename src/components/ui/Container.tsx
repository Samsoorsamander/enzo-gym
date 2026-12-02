import type { ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./Container.module.css";

export function Container({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "main";
}) {
  return <Tag className={cx(styles.container, className)}>{children}</Tag>;
}
