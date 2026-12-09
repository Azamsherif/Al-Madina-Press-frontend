import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaArrowLeft, FaCheckDouble, FaImages, FaPaperPlane } from 'react-icons/fa';
import { CAPABILITIES_TICKER, HERO_STATS } from '../data/siteData';
import { AnimatedCounter, LUXURY_EASE } from './motion/MotionPrimitives';

export function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const frameY = useTransform(scrollYProgress, [0, 1], ['0px', '36px']);
  const floatingCardY = useTransform(scrollYProgress, [0, 1], ['0px', '-24px']);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const tickerItems = [...CAPABILITIES_TICKER, ...CAPABILITIES_TICKER];

  return (
    <section id="home" ref={heroRef} className="hero-editorial">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="hero-warm-aura" aria-hidden="true" />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: LUXURY_EASE }}
              className="hero-studio-pill"
            >
              <span className="cmyk-dots" aria-hidden="true">
                <i className="dot-c" />
                <i className="dot-m" />
                <i className="dot-y" />
                <i className="dot-k" />
              </span>
              <span>مطبعة المدينة • تجربة متكاملة من التصميم للتسليم</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: LUXURY_EASE }}
              className="hero-editorial-title"
            >
              نصنع <span className="hero-highlight">تغليفاً وطباعة</span> تعكس قيمة علامتك التجارية
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: LUXURY_EASE }}
              className="hero-editorial-desc"
            >
              شريك الطباعة المعتمد لمحلات الحلويات الفاخرة، شركات الأدوية، ومراكز الأشعة. جميع مراحل الإنتاج تحت سقف واحد بأعلى معايير الدقة والالتزام.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: LUXURY_EASE }}
              className="d-flex flex-wrap gap-3 mt-4"
            >
              <motion.button
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('portfolio')}
                className="btn-editorial-primary"
              >
                <FaImages className="me-2" />
                <span>استكشف معرض الأعمال</span>
                <FaArrowLeft className="ms-2" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('contact')}
                className="btn-editorial-secondary"
              >
                <FaPaperPlane className="me-2" />
                <span>اطلب عرض سعر</span>
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: LUXURY_EASE }}
              className="hero-metrics-row"
            >
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="hero-metric-item">
                  <div className="hero-metric-num">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="hero-metric-text">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: LUXURY_EASE }}
              className="hero-visual-stage"
            >
              <motion.div style={{ y: frameY }} className="hero-main-card">
                <img
                  src={`${process.env.PUBLIC_URL}/pngtree-photolab-print-printing-of-landscapes-on-a-large-format-printer-image_2971395.jpg`}
                  alt="خطوط الطباعة الحديثة في مطبعة المدينة"
                  className="hero-main-img"
                />
                <div className="hero-main-caption">
                  <span className="hero-caption-tag">جودة أوفست متقدمة</span>
                  <p>دقة ألوان وتنفيذ هندسي متكامل</p>
                </div>
              </motion.div>

              <motion.div
                style={{ y: floatingCardY }}
                className="hero-inset-card d-none d-sm-block"
              >
                <img
                  src={`${process.env.PUBLIC_URL}/images/قصر نابولي.jpeg`}
                  alt="نماذج تغليف فاخرة"
                />
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hero-quality-chip"
              >
                <span className="hero-quality-icon">
                  <FaCheckDouble />
                </span>
                <div>
                  <strong>إشراف هندسي كامل</strong>
                  <span>فحص جودة قبل التسليم</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Capabilities Marquee Strip */}
      <div className="capabilities-marquee" aria-label="قدراتنا الطباعية">
        <motion.div
          className="marquee-track"
          animate={{ x: ['0%', '50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          {tickerItems.map((label, idx) => (
            <span key={`${label}-${idx}`} className="marquee-item">
              <span className="marquee-dot" aria-hidden="true" />
              {label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
