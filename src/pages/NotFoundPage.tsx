import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="card p24">
      <h1 className="pageTitle">העמוד לא נמצא</h1>
      <p className="muted">הקישור לא קיים או הוסר.</p>
      <Link className="btn" to="/">
        חזרה לבית
      </Link>
    </div>
  );
}
