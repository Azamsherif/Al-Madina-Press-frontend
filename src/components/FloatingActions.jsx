import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaArrowUp, FaWhatsapp } from 'react-icons/fa';
import { TEAM_CONTACTS } from '../data/siteData';

export function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 450);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-actions">
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.7, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 12 }}
            whileHover={{ y: -3, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={scrollToTop}
            className="scroll-top-btn"
            aria-label="العودة للأعلى"
          >
            <FaArrowUp />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        href={`https://wa.me/${TEAM_CONTACTS.abdullah.phone}`}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="whatsapp-float"
        aria-label="تواصل عبر واتساب"
      >
        <span className="whatsapp-pulse" aria-hidden="true" />
        <FaWhatsapp />
      </motion.a>
    </div>
  );
}
