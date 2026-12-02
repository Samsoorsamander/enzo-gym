"use client";

import { useTranslations } from "next-intl";
import styles from "./system.module.css";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("errors");

  return (
    <div className={styles.wrap}>
      <h1 className={`text-h2 ${styles.title}`}>{t("errorTitle")}</h1>
      <p className={styles.body}>{t("errorBody")}</p>
      <button type="button" className={styles.button} onClick={reset}>
        {t("errorRetry")}
      </button>
    </div>
  );
}
