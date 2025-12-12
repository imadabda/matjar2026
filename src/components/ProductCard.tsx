import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useCart } from '../contexts/CartContext';
import RatingStars from './RatingStars';
import { formatCurrency } from '../utils/format';
import './ProductCard.css';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <article className="productCard card">
      <Link className="productMedia" to={`/product/${product.id}`}>
        <img className="productImg" src={product.images[0]} alt={product.title} loading="lazy" />
      </Link>

      <div className="productBody">
        <div className="productTitleRow">
          <Link className="productTitle" to={`/product/${product.id}`}>
            {product.title}
          </Link>
          <span className="productCategory muted">{product.category}</span>
        </div>

        <p className="productDesc muted">{product.shortDescription}</p>

        <div className="productMeta">
          <RatingStars rating={product.rating} count={product.ratingCount} />
        </div>

        <div className="productBottom">
          <div className="productPrice">
            <div className="priceNow">{formatCurrency(product.price)}</div>
            {product.originalPrice ? (
              <div className="priceWas muted">{formatCurrency(product.originalPrice)}</div>
            ) : null}
          </div>

          <button type="button" className="btn" onClick={() => addToCart(product)}>
            הוסף לסל
          </button>
        </div>
      </div>
    </article>
  );
}
