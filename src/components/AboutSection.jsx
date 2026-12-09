import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaClock, FaDraftingCompass, FaShieldAlt, FaStar } from 'react-icons/fa';
import { ABOUT_HIGHLIGHTS } from '../data/siteData';
import { Reveal } from './motion/MotionPrimitives';

export function AboutSection() {
  return (
    <section id="about" className="about-bento-section">
      <div className="container">
        <Reveal className="editorial-section-head">
          <div className="editorial-section-meta">
            <span className="section-index">01</span>
            <span className="section-tag">لماذا مطبعة المدينة؟</span>
          </div>
          <div className="editorial-head-row">
            <h2>تجربة طباعة متكاملة من التصميم إلى التسليم</h2>
            <p>
              جميع مراحل العمل تحت سقف واحد لضمان السرعة، الدقة اللونية، والثبات في كل طلبية.
            </p>
          </div>
        </Reveal>

        <div className="bento-grid">
          <Reveal className="bento-tile bento-story">
            <span className="bento-kicker">هوية مطبعية متكاملة</span>
            <h3>شغل يليق باسم علامتك التجارية</h3>
            <p className="bento-desc">
              نجمع بين التصميم الجرافيكي المتخصص، خطوط الأوفست الحديثة، والتكسير والتشطيب الدقيق لتخرج كل عبوة أو مطبوعة بمستوى ينافس كبرى العلامات.
            </p>

            <div className="bento-checklist">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item} className="bento-check-row">
                  <FaCheckCircle className="bento-check-icon" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="bento-promise-pill">
              <FaStar />
              <span>مطبعة المدينة… جودة تثق فيها، وخدمة تكمّل شغلك على أعلى مستوى</span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="bento-tile bento-visual">
            <img
              src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800"
              alt="استوديو التصميم والإنتاج في مطبعة المدينة"
              loading="lazy"
            />
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="bento-visual-badge"
            >
              <FaShieldAlt />
              <div>
                <strong>معايير جودة معتمدة</strong>
                <span>إشراف هندسي في كل مرحلة</span>
              </div>
            </motion.div>
          </Reveal>

          <Reveal delay={0.14} className="bento-tile bento-mini bento-mini-dark">
            <div className="bento-mini-icon">
              <FaDraftingCompass />
            </div>
            <h4>تصميم هندسي للعبوات</h4>
            <p>قوالب قص وتقفيل دقيقة تحفظ المنتج وتبرز فخامته عند العرض.</p>
          </Reveal>

          <Reveal delay={0.2} className="bento-tile bento-mini bento-mini-gold">
            <div className="bento-mini-icon">
              <FaClock />
            </div>
            <h4>التزام صارم بالمواعيد</h4>
            <p>جدول إنتاج واضح يضمن استلام طلبيتك في التوقيت المتفق عليه.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
