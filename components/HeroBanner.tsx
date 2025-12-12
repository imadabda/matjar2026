'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import type { HeroSlide } from '@/lib/mockData';
import styles from './HeroBanner.module.css';

export function HeroBanner({ slides }: { slides: HeroSlide[] }) {
  const safeSlides = useMemo(() => slides.filter(Boolean), [slides]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (safeSlides.length <= 1) return;

    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % safeSlides.length);
    }, 5500);

    return () => window.clearInterval(id);
  }, [safeSlides.length]);

  const goPrev = () => setActive((prev) => (prev - 1 + safeSlides.length) % safeSlides.length);
  const goNext = () => setActive((prev) => (prev + 1) % safeSlides.length);

  return (
    <section className={styles.wrap} aria-label="מבצעים מתחלפים">
      <div className={styles.shell}>
        <div className={styles.slides}>
          {safeSlides.map((s, idx) => {
            const isActive = idx === active;
            return (
              <div
                key={s.id}
                className={`${styles.slide} ${isActive ? styles.active : ''}`}
                aria-hidden={!isActive}
              >
                <div className={styles.content}>
                  <div className={styles.eyebrow}>{s.eyebrow}</div>
                  <h1 className={styles.title}>{s.title}</h1>
                  <p className={styles.desc}>{s.description}</p>

                  <div className={styles.ctas}>
                    <a className={styles.primaryCta} href="#">
                      {s.primaryCta}
                    </a>
                    <a className={styles.secondaryCta} href="#">
                      {s.secondaryCta}
                    </a>
                  </div>
                </div>

                <div className={styles.media}>
                  <Image
                    className={styles.image}
                    src={s.imageSrc}
                    alt={s.imageAlt}
                    width={900}
                    height={600}
                    priority={idx === 0}
                    sizes="(max-width: 860px) 100vw, 520px"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.navButton}
            onClick={goPrev}
            aria-label="שקופית קודמת"
          >
            ‹
          </button>

          <div className={styles.dots} role="tablist" aria-label="בחירת שקופית">
            {safeSlides.map((s, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  className={`${styles.dot} ${isActive ? styles.dotActive : ''}`}
                  onClick={() => setActive(idx)}
                  aria-label={`שקופית ${idx + 1}`}
                  aria-current={isActive}
                />
              );
            })}
          </div>

          <button
            type="button"
            className={styles.navButton}
            onClick={goNext}
            aria-label="שקופית הבאה"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
