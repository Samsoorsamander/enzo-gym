import { cx } from "@/lib/utils";
import styles from "./SectionHeading.module.css";

export function SectionHeading({
  label,
  title,
  align = "start",
  as: Tag = "h2",
}: {
  label?: string;
  title: string;
  align?: "start" | "center";
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div
      className={cx(styles.wrap, align === "center" && styles.center)}
    >
      {label ? <span className={cx("text-label", styles.label)}>{label}</span> : null}
      <Tag className={cx("text-h2", styles.title)}>{title}</Tag>
      <span className={styles.accent} aria-hidden />
    </div>
  );
}
