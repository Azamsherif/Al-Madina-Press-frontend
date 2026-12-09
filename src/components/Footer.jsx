import React from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import { COMPANY_INFO, TEAM_CONTACTS } from '../data/siteData';

export function Footer() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-5">
            <h5 className="footer-brand-title">
              <img
                src="/logo-new.png"
                alt={COMPANY_INFO.name}
                className="footer-logo"
              />
              {COMPANY_INFO.name}
            </h5>
            <p className="footer-desc">
              شركاء موثوقون لمحلات الحلويات، مراكز الأشعة، وشركات الأدوية. نقدّم حلول التغليف والطباعة بجودة عالية ومعايير احترافية تضمن لك منتجاً نهائياً يعكس هويتك ويعزّز ثقة عملائك.
            </p>
            <ul className="footer-features">
              <li>تصميم عبوات وباكدج احترافي</li>
              <li>طباعة عالية الدقة بأفضل الخامات</li>
              <li>حلول تغليف متوافقة مع معايير السلامة والجودة</li>
              <li>دعم كامل للشركات والمتاجر بأنواعها</li>
            </ul>
            <p className="footer-motto">
              معانا هتلاقي خدمة سريعة، جودة ثابتة، وشغل يليق باسمك.
            </p>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5>روابط سريعة</h5>
            <ul className="list-unstyled footer-links">
              <li>
                <a href="#about" onClick={(e) => scrollToSection(e, 'about')}>
                  من نحن
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => scrollToSection(e, 'services')}>
                  خدماتنا
                </a>
              </li>
              <li>
                <a href="#portfolio" onClick={(e) => scrollToSection(e, 'portfolio')}>
                  معرض الأعمال
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>
                  تواصل معنا
                </a>
              </li>
              <li>
                <Link to="/admin">لوحة الإدارة</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-6">
            <h5>تواصل معنا</h5>
            <div className="footer-contact-list">
              <p>
                <FaPhone className="text-gold" />
                <span dir="ltr">{TEAM_CONTACTS.abdullah.displayPhone}</span>
              </p>
              <p>
                <FaPhone className="text-gold" />
                <span dir="ltr">{TEAM_CONTACTS.ahmed.displayPhone}</span>
              </p>
              <p>
                <FaEnvelope className="text-gold" />
                <span>{COMPANY_INFO.email}</span>
              </p>
              <p>
                <FaMapMarkerAlt className="text-gold" />
                <span>{COMPANY_INFO.address}</span>
              </p>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />
        <div className="text-center footer-copyright">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
