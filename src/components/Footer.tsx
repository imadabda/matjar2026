import './Footer.css';

export default function Footer() {
  return (
    <footer className="siteFooter">
      <div className="container footerInner">
        <div className="muted">© {new Date().getFullYear()} חנות לדוגמה</div>
        <div className="muted">כל הנתונים הם דמו / mock</div>
      </div>
    </footer>
  );
}
