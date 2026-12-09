import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowLeft } from 'react-icons/fa';
import { SERVICES } from '../data/siteData';
import { IconMapper } from './IconMapper';
import { Reveal, StaggerContainer, StaggerItem } from './motion/MotionPrimitives';

export function ServicesSection() {
  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="services" className="services-editorial-section">
      <div className="container">
        <Reveal className="editorial-section-head">
          <div className="editorial-section-meta">
            <span className="section-index">02</span>
            <span className="section-tag">الخدمات المتخصصة</span>
          </div>
          <div className="editorial-head-row">
            <h2>حلول طباعة وتغليف مصممة لقطاعك</h2>
            <p>
              من علب الحلويات الفاخرة إلى العبوات الدوائية والكتب، نغطي كافة احتياجاتك الإنتاجية.
            </p>
          </div>
        </Reveal>

        <StaggerContainer className="row g-4">
          {SERVICES.map((service, index) => (
            <StaggerItem key={service.id} className="col-lg-4 col-md-6">
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="service-arch-card"
              >
                <div className="service-arch-top">
                  <span className="service-arch-num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="service-arch-badge">{service.badge}</span>
                </div>

                <div className="service-arch-icon">
                  <IconMapper iconKey={service.iconKey} />
                </div>

                <h4>{service.title}</h4>
                <p>{service.description}</p>

                <button
                  type="button"
                  onClick={scrollToContact}
                  className="service-arch-btn"
                >
                  <span>اطلب تسعيرة للخدمة</span>
                  <FaArrowLeft />
                </button>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
