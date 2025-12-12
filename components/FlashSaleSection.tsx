'use client';

import { useEffect, useMemo, useState } from 'react';
import styles from './FlashSaleSection.module.css';

function pad2(n: number) {
  return n.toString().padStart(2, '0');
}

function getParts(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { hours, minutes, seconds };
}

export function FlashSaleSection() {
  const endsAt = useMemo(() => Date.now() + 1000 * 60 * 60 * 3 + 1000 * 60 * 24, []);
  const [remainingMs, setRemainingMs] = useState(() => Math.max(0, endsAt - Date.now()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemainingMs(Math.max(0, endsAt - Date.now()));
    }, 1000);

    return () => window.clearInterval(id);
  }, [endsAt]);

  const { hours, minutes, seconds } = getParts(remainingMs);
  const finished = remainingMs <= 0;

  return (
    <section className={`${styles.root} section`}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <div className={styles.eyebrow}>מבצע בזק</div>
            <h2 className={styles.title}>פלאש סייל</h2>
            <p className={styles.subtitle}>
              {finished ? 'המבצע הסתיים — עוד דילים בדרך.' : 'מבצע בזק מסתיים בעוד:'}
            </p>
          </div>

          <div className={styles.timer} aria-label="טיימר פלאש סייל">
            <div className={styles.timeBox}>
              <div className={styles.timeValue}>{pad2(hours)}</div>
              <div className={styles.timeLabel}>שע׳</div>
            </div>
            <span className={styles.sep}>:</span>
            <div className={styles.timeBox}>
              <div className={styles.timeValue}>{pad2(minutes)}</div>
              <div className={styles.timeLabel}>דק׳</div>
            </div>
            <span className={styles.sep}>:</span>
            <div className={styles.timeBox}>
              <div className={styles.timeValue}>{pad2(seconds)}</div>
              <div className={styles.timeLabel}>שנ׳</div>
            </div>
          </div>
        </div>

        <div className={styles.badges}>
          <div className={styles.badge}>עד 60% הנחה</div>
          <div className={styles.badgeAlt}>מחירים מוגבלים בזמן</div>
          <div className={styles.badgeAlt}>כפתור "הוסף לסל" בכל מוצר</div>
        </div>
      </div>
    </section>
  );
}
