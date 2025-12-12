import { CollectionsGrid } from '@/components/CollectionsGrid';
import { FlashSaleSection } from '@/components/FlashSaleSection';
import { HeroBanner } from '@/components/HeroBanner';
import { ProductGrid } from '@/components/ProductGrid';
import { curatedCollections, featuredProducts, heroSlides } from '@/lib/mockData';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <main>
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <div className={styles.brand}>
            <div className={styles.logoMark} aria-hidden="true">
              H
            </div>
            <div>
              <div className={styles.brandName}>חנות הדמו</div>
              <div className={styles.brandTagline}>מבצעים • פלאש סייל • מוצרים מומלצים</div>
            </div>
          </div>

          <nav className={styles.nav} aria-label="קישורים מהירים">
            <a className={styles.navLink} href="#flash">פלאש סייל</a>
            <a className={styles.navLink} href="#products">מוצרים</a>
            <a className={styles.navLink} href="#collections">מותגים</a>
          </nav>
        </div>
      </header>

      <div className="container">
        <HeroBanner slides={heroSlides} />

        <div id="flash">
          <FlashSaleSection />
        </div>

        <section id="collections" className="section">
          <div className="sectionTitleRow">
            <h2 className="sectionTitle">מותגים ואוספים נבחרים</h2>
            <p className="sectionSubtitle">כמו באתרים הגדולים — ריווח נקי והובר חלק</p>
          </div>
          <CollectionsGrid collections={curatedCollections} />
        </section>

        <section id="products" className="section">
          <div className="sectionTitleRow">
            <h2 className="sectionTitle">מוצרים מומלצים</h2>
            <p className="sectionSubtitle">מחיר, מחיר מקורי, תג הנחה ודירוגים</p>
          </div>
          <ProductGrid products={featuredProducts} />
        </section>

        <footer className={styles.footer}>
          <div className={styles.footerCard}>
            <div className={styles.footerTitle}>סיימת לגלול?</div>
            <div className={styles.footerText}>
              זהו דף בית דמו עם תמיכה מלאה בכיוון ימין־לשמאל, אנימציות הובר וטיימר פעיל.
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
