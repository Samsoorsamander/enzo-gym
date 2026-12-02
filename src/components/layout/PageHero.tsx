import { SmartImage } from "@/components/media/SmartImage";
import type { ImageId } from "@/content/images";
import styles from "./PageHero.module.css";

export async function PageHero({
  title,
  intro,
  imageId,
}: {
  title: string;
  intro?: string;
  imageId: ImageId;
}) {
  return (
    <header className={styles.hero}>
      <div className={styles.media}>
        <SmartImage id={imageId} fill priority sizes="100vw" />
        <div className={styles.overlay} />
      </div>
      <div className={styles.content}>
        <h1 className="text-display">{title}</h1>
        {intro ? <p className={styles.intro}>{intro}</p> : null}
      </div>
    </header>
  );
}
