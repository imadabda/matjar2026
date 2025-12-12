import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById, getRelatedProducts } from '../mocks/products';
import { useCart } from '../contexts/CartContext';
import RatingStars from '../components/RatingStars';
import ProductCard from '../components/ProductCard';
import { formatCurrency, formatPercent } from '../utils/format';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
  const { productId } = useParams();
  const product = productId ? getProductById(productId) : undefined;
  const related = useMemo(() => (productId ? getRelatedProducts(productId) : []), [productId]);
  const { addToCart } = useCart();
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  if (!product) {
    return (
      <div className="card p24">
        <h1 className="pageTitle">המוצר לא נמצא</h1>
        <p className="muted">בדקו את הקישור או חזרו לעמוד הבית.</p>
        <Link className="btn btnSecondary" to="/">
          חזרה לבית
        </Link>
      </div>
    );
  }

  const hero = product.images[Math.min(activeImgIdx, product.images.length - 1)];
  const hasDiscount = typeof product.originalPrice === 'number' && product.originalPrice > product.price;
  const discount = hasDiscount ? (product.originalPrice! - product.price) / product.originalPrice! : 0;

  return (
    <div className="productDetail">
      <div className="breadcrumbs muted">
        <Link to="/">בית</Link> / <span>{product.title}</span>
      </div>

      <section className="detailTop grid gridCols2">
        <div className="card detailMedia">
          <div className="heroWrap">
            <img className="heroImg" src={hero} alt={product.title} />
          </div>

          <div className="thumbs" aria-label="גלריית תמונות">
            {product.images.map((src, idx) => (
              <button
                key={src}
                type="button"
                className={idx === activeImgIdx ? 'thumb active' : 'thumb'}
                onClick={() => setActiveImgIdx(idx)}
                aria-label={`תמונה ${idx + 1}`}
              >
                <img src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div className="card detailInfo">
          <h1 className="pageTitle">{product.title}</h1>
          <p className="muted" style={{ marginTop: 0 }}>
            {product.shortDescription}
          </p>

          <div className="priceBlock">
            <div className="priceRow">
              <div className="priceNow">{formatCurrency(product.price)}</div>
              {hasDiscount ? (
                <div className="priceWas muted">
                  {formatCurrency(product.originalPrice!)} <span className="discountPill">-{formatPercent(discount)}</span>
                </div>
              ) : null}
            </div>
            <RatingStars rating={product.rating} count={product.ratingCount} />
          </div>

          <div className="ctaRow">
            <button type="button" className="btn" onClick={() => addToCart(product)}>
              הוסף לסל
            </button>
            <Link className="btn btnSecondary" to="/cart">
              מעבר לסל
            </Link>
          </div>

          <div className="divider" />

          <h2 className="sectionTitle">תיאור מפורט</h2>
          <p className="detailDesc">{product.description}</p>
        </div>
      </section>

      <section className="detailGrid grid gridCols2">
        <div className="card sectionCard">
          <h2 className="sectionTitle">מפרט טכני</h2>
          <div className="tableWrap">
            <table className="specTable">
              <tbody>
                {Object.entries(product.specs).map(([k, v]) => (
                  <tr key={k}>
                    <th>{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card sectionCard">
          <h2 className="sectionTitle">ביקורות</h2>
          <div className="reviews">
            {product.reviews.map((r) => (
              <article key={r.id} className="review">
                <div className="reviewTop">
                  <div className="reviewTitle">
                    <strong>{r.title}</strong>
                    <span className="muted"> · {r.author}</span>
                  </div>
                  <span className="muted">{new Date(r.date).toLocaleDateString('he-IL')}</span>
                </div>
                <RatingStars rating={r.rating} />
                <p className="reviewBody">{r.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="related">
        <div className="relatedHeader">
          <h2 className="sectionTitle">אולי יעניין אותך גם</h2>
          <Link className="muted" to="/">
            לכל המוצרים
          </Link>
        </div>

        <div className="relatedScroller">
          {related.map((p) => (
            <div key={p.id} className="relatedItem">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
