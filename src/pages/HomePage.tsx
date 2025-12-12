import ProductCard from '../components/ProductCard';
import { products } from '../mocks/products';
import './HomePage.css';

export default function HomePage() {
  return (
    <div className="home">
      <section className="homeHero card">
        <div className="homeHeroInner">
          <h1 className="homeTitle">קונים חכם, בקצב שלכם</h1>
          <p className="homeSubtitle muted">
            קטלוג דמו בעברית וב-RTL — הוסיפו לסל, עדכנו כמויות והמשיכו לתשלום.
          </p>
        </div>
      </section>

      <div className="homeHeader">
        <h2 className="sectionTitle">מוצרים מומלצים</h2>
        <div className="muted">{products.length} פריטים</div>
      </div>

      <section className="grid gridCols3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </section>
    </div>
  );
}
