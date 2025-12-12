import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './Header.css';

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="siteHeader">
      <div className="container headerInner">
        <Link className="brand" to="/">
          חנות לדוגמה
        </Link>

        <nav className="navLinks" aria-label="ראשי">
          <NavLink className={({ isActive }) => (isActive ? 'navLink active' : 'navLink')} to="/">
            בית
          </NavLink>
          <NavLink className={({ isActive }) => (isActive ? 'navLink active' : 'navLink')} to="/cart">
            סל
          </NavLink>
          <NavLink className={({ isActive }) => (isActive ? 'navLink active' : 'navLink')} to="/checkout">
            תשלום
          </NavLink>
        </nav>

        <Link className="cartLink" to="/cart" aria-label="עבור לסל">
          <span className="cartIcon">🛒</span>
          {totalItems > 0 ? <span className="badge headerBadge">{totalItems}</span> : null}
        </Link>
      </div>
    </header>
  );
}
