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

  if (fill) {
    return (
      <div className={cx(styles.figure, styles.fill, className)}>
        <Image
          src={asset.src}
          alt={alt}
          fill
          priority={priority}
          fetchPriority={priority ? "high" : "auto"}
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
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
        quality={quality}
        sizes={sizes}
        className={cx(styles.image, imgClassName)}
      />
    </div>
  );
}
