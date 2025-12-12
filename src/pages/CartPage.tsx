import { Link } from 'react-router-dom';
import QuantityStepper from '../components/QuantityStepper';
import { useCart } from '../contexts/CartContext';
import { formatCurrency } from '../utils/format';
import './CartPage.css';

export default function CartPage() {
  const { items, subtotal, total, removeFromCart, setQuantity } = useCart();

  return (
    <div className="cartPage">
      <div className="cartHeader">
        <h1 className="pageTitle">הסל שלי</h1>
        <div className="muted">{items.length ? `${items.length} פריטים` : 'הסל ריק'}</div>
      </div>

      {items.length === 0 ? (
        <div className="card p24">
          <p className="muted" style={{ marginTop: 0 }}>
            עדיין לא הוספתם מוצרים לסל.
          </p>
          <Link className="btn" to="/">
            חזרה לקניות
          </Link>
        </div>
      ) : (
        <div className="cartLayout">
          <section className="cartItems">
            {items.map(({ product, quantity }) => (
              <article key={product.id} className="cartRow card">
                <Link className="rowMedia" to={`/product/${product.id}`}>
                  <img className="rowImg" src={product.images[0]} alt={product.title} loading="lazy" />
                </Link>

                <div className="rowBody">
                  <div className="rowTop">
                    <div>
                      <Link className="rowTitle" to={`/product/${product.id}`}>
                        {product.title}
                      </Link>
                      <div className="muted rowMeta">{formatCurrency(product.price)} ליחידה</div>
                    </div>

                    <button type="button" className="linkDanger" onClick={() => removeFromCart(product.id)}>
                      הסר
                    </button>
                  </div>

                  <div className="rowBottom">
                    <QuantityStepper value={quantity} onChange={(next) => setQuantity(product.id, next)} />
                    <div className="rowTotal">{formatCurrency(product.price * quantity)}</div>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <aside className="cartSummary card">
            <h2 className="sectionTitle">סיכום הזמנה</h2>

            <div className="summaryRow">
              <span className="muted">סכום ביניים</span>
              <strong>{formatCurrency(subtotal)}</strong>
            </div>
            <div className="summaryRow">
              <span className="muted">משלוח</span>
              <strong>{formatCurrency(0)}</strong>
            </div>
            <div className="summaryDivider" />
            <div className="summaryRow total">
              <span>סה"כ</span>
              <strong>{formatCurrency(total)}</strong>
            </div>

            <Link className="btn" to="/checkout">
              להמשך לתשלום
            </Link>
            <Link className="btn btnSecondary" to="/">
              המשך קניות
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
