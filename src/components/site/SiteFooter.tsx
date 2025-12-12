import React from 'react';
import { Link } from 'react-router-dom';

const SiteFooter: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-100 mt-16">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Us Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">אודות החנות</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              החנות המקוונת המובילה בישראל עם מגוון רחב של מוצרים איכותיים. אנו מתחייבים לספק שירות עולם ראשון ומחירים תחרותיים.
            </p>
          </div>

          {/* Customer Service Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">שירות ללקוחות</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:info@store.co.il"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  📧 info@store.co.il
                </a>
              </li>
              <li>
                <a
                  href="tel:+972312345678"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  📞 03-1234567
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  💬 צ'אט חי
                </a>
              </li>
            </ul>
          </div>

          {/* Return Policy Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">מדיניות החזרה</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  החזרה תוך 30 יום
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  החזר כספי מלא
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  מוצרים בתנאים מקוריים
                </a>
              </li>
            </ul>
          </div>

          {/* Shipping Info Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">מידע משלוח</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  משלוח חינם מעל ₪150
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  דרך משלוח בטוחה
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  עקוב בזמן אמת
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-3 text-white">קישורים מהירים</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  בית
                </Link>
              </li>
              <li>
                <Link
                  to="/categories"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  קטגוריות
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  עגלה
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-3 text-white">משפטי</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  תנאי השימוש
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  מדיניות פרטיות
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  עוגיות
                </a>
              </li>
            </ul>
          </div>

          {/* Social / Newsletter */}
          <div>
            <h4 className="font-semibold mb-3 text-white">עקוב אחרינו</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 bg-gray-800 rounded-full hover:bg-brand-blue transition-colors duration-200"
                aria-label="Facebook"
              >
                f
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 bg-gray-800 rounded-full hover:bg-brand-blue transition-colors duration-200"
                aria-label="Twitter"
              >
                𝕏
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 bg-gray-800 rounded-full hover:bg-brand-blue transition-colors duration-200"
                aria-label="Instagram"
              >
                📷
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-gray-950 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 חנות מקוונת ישראלית. כל הזכויות שמורות.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
