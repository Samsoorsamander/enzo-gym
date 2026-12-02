import styles from "./Marquee.module.css";

export function Marquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return (
    <div className={styles.track} aria-hidden>
      <div className={styles.inner}>
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className={styles.item}>
            {item}
            <span className={styles.dot}>•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
