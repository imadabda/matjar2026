import Image from 'next/image';
import type { Collection } from '@/lib/mockData';
import styles from './CollectionsGrid.module.css';

export function CollectionsGrid({ collections }: { collections: Collection[] }) {
  return (
    <div className={styles.grid}>
      {collections.map((c) => (
        <a key={c.id} className={styles.card} href="#">
          <div className={styles.media}>
            <Image
              className={styles.image}
              src={c.imageSrc}
              alt={c.imageAlt}
              width={320}
              height={220}
              sizes="(max-width: 768px) 50vw, 240px"
            />
          </div>
          <div className={styles.body}>
            <div className={styles.title}>{c.title}</div>
            <div className={styles.subtitle}>{c.subtitle}</div>
          </div>
        </a>
      ))}
    </div>
  );
}
