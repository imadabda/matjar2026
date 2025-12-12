'use client';

import Image from 'next/image';
import { formatPriceILS } from '@/lib/format';
import type { Product } from '@/lib/mockData';
import styles from './ProductCard.module.css';
import { RatingStars } from './RatingStars';

export function ProductCard({ product }: { product: Product }) {
  const discountPercent = Math.max(
    0,
    Math.round((1 - product.price / product.originalPrice) * 100)
  );

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image
          className={styles.image}
          src={product.imageSrc}
          alt={product.imageAlt}
          width={720}
          height={520}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 260px"
        />

        {discountPercent > 0 ? (
          <div className={styles.discountPill}>-{discountPercent}%</div>
        ) : null}

        {product.badge ? <div className={styles.badge}>{product.badge}</div> : null}
      </div>

      <div className={styles.body}>
        <h3 className={styles.name} title={product.name}>
          {product.name}
        </h3>

        <div className={styles.prices}>
          <span className={styles.price}>{formatPriceILS(product.price)}</span>
          <span className={styles.originalPrice}>
            {formatPriceILS(product.originalPrice)}
          </span>
        </div>

        <RatingStars rating={product.rating} reviewsCount={product.reviewsCount} />

        <button className={styles.addToCart} type="button">
          הוסף לסל
        </button>
      </div>
    </article>
  );
}
