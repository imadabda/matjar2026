import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { formatCurrency } from '../utils/format';
import './CheckoutPage.css';

type CheckoutFormValues = {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  notes?: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
};

export default function CheckoutPage() {
  const { items, subtotal, total, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);

  const itemLines = useMemo(
    () =>
      items.map(({ product, quantity }) => ({
        id: product.id,
        title: product.title,
        qty: quantity,
        price: product.price,
        lineTotal: product.price * quantity
      })),
    [items],
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<CheckoutFormValues>({ mode: 'onTouched' });

  if (items.length === 0 && !submitted) {
    return (
      <div className="card p24">
        <h1 className="pageTitle">תשלום</h1>
        <p className="muted">אין פריטים בסל. הוסיפו מוצר ואז חזרו לכאן.</p>
        <Link className="btn" to="/">
          חזרה לקניות
        </Link>
      </div>
    );
  }

  const onSubmit = (values: CheckoutFormValues) => {
    void values;
    clearCart();
    setSubmitted(true);
  };

  return (
    <div className="checkoutPage">
      <div className="checkoutHeader">
        <h1 className="pageTitle">תשלום</h1>
        <Link className="muted" to="/cart">
          חזרה לסל
        </Link>
      </div>

      {submitted ? (
        <section className="card p24">
          <h2 className="sectionTitle">ההזמנה התקבלה!</h2>
          <p className="muted">תודה — קיבלנו את הפרטים ונשלח עדכון בהקדם.</p>
          <Link className="btn" to="/">
            חזרה לבית
          </Link>
        </section>
      ) : (
        <div className="checkoutLayout">
          <form className="card checkoutForm" onSubmit={handleSubmit(onSubmit)} noValidate>
            <h2 className="sectionTitle">פרטי משלוח</h2>

            <div className="formGrid">
              <div className="field">
                <label htmlFor="fullName">שם מלא*</label>
                <input id="fullName" {...register('fullName', { required: 'שדה חובה' })} />
                {errors.fullName ? <div className="error">{errors.fullName.message}</div> : null}
              </div>

              <div className="field">
                <label htmlFor="phone">טלפון*</label>
                <input
                  id="phone"
                  inputMode="tel"
                  {...register('phone', {
                    required: 'שדה חובה',
                    pattern: { value: /^[0-9+\-\s]{7,15}$/, message: 'מספר טלפון לא תקין' }
                  })}
                />
                {errors.phone ? <div className="error">{errors.phone.message}</div> : null}
              </div>

              <div className="field">
                <label htmlFor="email">אימייל*</label>
                <input
                  id="email"
                  inputMode="email"
                  {...register('email', {
                    required: 'שדה חובה',
                    pattern: { value: /^\S+@\S+\.\S+$/, message: 'אימייל לא תקין' }
                  })}
                />
                {errors.email ? <div className="error">{errors.email.message}</div> : null}
              </div>

              <div className="field">
                <label htmlFor="city">עיר*</label>
                <input id="city" {...register('city', { required: 'שדה חובה' })} />
                {errors.city ? <div className="error">{errors.city.message}</div> : null}
              </div>

              <div className="field full">
                <label htmlFor="address">כתובת*</label>
                <input id="address" {...register('address', { required: 'שדה חובה' })} />
                {errors.address ? <div className="error">{errors.address.message}</div> : null}
              </div>

              <div className="field full">
                <label htmlFor="notes">הערות (אופציונלי)</label>
                <textarea id="notes" rows={3} {...register('notes')} />
              </div>
            </div>

            <div className="formDivider" />

            <h2 className="sectionTitle">פרטי תשלום</h2>

            <div className="formGrid">
              <div className="field full">
                <label htmlFor="cardName">שם על הכרטיס*</label>
                <input id="cardName" {...register('cardName', { required: 'שדה חובה' })} />
                {errors.cardName ? <div className="error">{errors.cardName.message}</div> : null}
              </div>

              <div className="field full">
                <label htmlFor="cardNumber">מספר כרטיס*</label>
                <input
                  id="cardNumber"
                  inputMode="numeric"
                  placeholder="XXXX XXXX XXXX XXXX"
                  {...register('cardNumber', {
                    required: 'שדה חובה',
                    pattern: { value: /^[0-9\s]{12,19}$/, message: 'מספר כרטיס לא תקין' }
                  })}
                />
                {errors.cardNumber ? <div className="error">{errors.cardNumber.message}</div> : null}
              </div>

              <div className="field">
                <label htmlFor="expiry">תוקף*</label>
                <input
                  id="expiry"
                  placeholder="MM/YY"
                  {...register('expiry', {
                    required: 'שדה חובה',
                    pattern: { value: /^(0[1-9]|1[0-2])\/(\d{2})$/, message: 'תוקף לא תקין' }
                  })}
                />
                {errors.expiry ? <div className="error">{errors.expiry.message}</div> : null}
              </div>

              <div className="field">
                <label htmlFor="cvc">CVC*</label>
                <input
                  id="cvc"
                  inputMode="numeric"
                  placeholder="123"
                  {...register('cvc', {
                    required: 'שדה חובה',
                    pattern: { value: /^\d{3,4}$/, message: 'CVC לא תקין' }
                  })}
                />
                {errors.cvc ? <div className="error">{errors.cvc.message}</div> : null}
              </div>
            </div>

            <button className="btn submitBtn" type="submit" disabled={isSubmitting}>
              אשר הזמנה
            </button>

            <p className="muted finePrint">
              * דמו בלבד — לא מתבצע חיוב אמיתי.
            </p>
          </form>

          <aside className="card orderSummary">
            <h2 className="sectionTitle">סיכום</h2>
            <div className="lines">
              {itemLines.map((line) => (
                <div className="line" key={line.id}>
                  <div className="lineMain">
                    <div className="lineTitle">{line.title}</div>
                    <div className="muted">כמות: {line.qty}</div>
                  </div>
                  <strong>{formatCurrency(line.lineTotal)}</strong>
                </div>
              ))}
            </div>
            <div className="summaryDivider" />
            <div className="summaryRow">
              <span className="muted">סכום ביניים</span>
              <strong>{formatCurrency(subtotal)}</strong>
            </div>
            <div className="summaryRow">
              <span className="muted">משלוח</span>
              <strong>{formatCurrency(0)}</strong>
            </div>
            <div className="summaryRow total">
              <span>סה"כ</span>
              <strong>{formatCurrency(total)}</strong>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
