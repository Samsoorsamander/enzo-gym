import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { getImage, type ImageId } from "@/content/images";
import { cx } from "@/lib/utils";
import styles from "./SmartImage.module.css";

type Props = {
  id: ImageId;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  className?: string;
  imgClassName?: string;
};

export async function SmartImage({
  id,
  fill,
  priority,
  sizes = "(max-width: 768px) 100vw, 50vw",
  quality = 75,
  className,
  imgClassName,
}: Props) {
  const t = await getTranslations();
  const asset = getImage(id);
  const alt = t(asset.altKey);

  // Next 16 deprecates `priority` in favor of explicit loading/fetchPriority.
  // Prefer eager+high for LCP candidates instead of preload links when more than
  // one above-the-fold image may compete across viewports.
  const loading = priority ? "eager" : undefined;
  const fetchPriority = priority ? "high" : "auto";

  if (fill) {
    return (
      <div className={cx(styles.figure, styles.fill, className)}>
        <Image
          src={asset.src}
          alt={alt}
          fill
          loading={loading}
          fetchPriority={fetchPriority}
          quality={quality}
          sizes={sizes}
          className={cx(styles.image, imgClassName)}
        />
      </div>
    );
  }

  return (
    <div className={cx(styles.figure, className)}>
      <Image
        src={asset.src}
        alt={alt}
        width={asset.width}
        height={asset.height}
        loading={loading}
        fetchPriority={fetchPriority}
        quality={quality}
        sizes={sizes}
        className={cx(styles.image, imgClassName)}
      />
    </div>
  );
}
