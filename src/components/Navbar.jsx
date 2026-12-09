import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FaBars, FaCog, FaTimes } from 'react-icons/fa';
import { COMPANY_INFO, NAV_LINKS } from '../data/siteData';
import { LUXURY_EASE } from './motion/MotionPrimitives';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const scrollPos = window.scrollY + 150;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  return (
    <>
      <header className="navbar-floating-wrap">
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className={`navbar-pill ${isScrolled ? 'scrolled' : ''}`}
        >
          <a
            className="navbar-brand"
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
          >
            <img src="/logo-new.png" alt={COMPANY_INFO.name} />
            <div className="brand-text-wrap">
              <span className="brand-title">{COMPANY_INFO.name}</span>
              <span className="brand-subtitle d-none d-sm-flex align-items-center gap-1">
                <span className="cmyk-dots" aria-hidden="true">
                  <i className="dot-c" />
                  <i className="dot-m" />
                  <i className="dot-y" />
                  <i className="dot-k" />
                </span>
                استوديو الطباعة والتغليف
              </span>
            </div>
          </a>

          <div className="d-none d-lg-flex align-items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`nav-link-pill ${isActive ? 'active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navPillBg"
                      className="nav-active-pill-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="position-relative" style={{ zIndex: 1 }}>
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>

          <div className="d-flex align-items-center gap-2">
            <Link to="/admin" className="nav-admin-pill d-none d-lg-inline-flex">
              <FaCog />
              <span>لوحة الإدارة</span>
            </Link>

            <button
              type="button"
              className="mobile-menu-toggle d-lg-none"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            className="mobile-menu-card d-lg-none"
          >
            <div className="d-flex flex-column gap-2">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className={activeSection === item.id ? 'active' : ''}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  {item.label}
                </motion.a>
              ))}
              <Link
                to="/admin"
                className="admin-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaCog className="me-2" />
                لوحة الإدارة
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
