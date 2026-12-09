import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteRight, FaStar } from 'react-icons/fa';
import { TESTIMONIALS } from '../data/siteData';
import { IconMapper } from './IconMapper';
import { Reveal, StaggerContainer, StaggerItem } from './motion/MotionPrimitives';

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="testimonials-editorial-section">
      <div className="container">
        <Reveal className="editorial-section-head">
          <div className="editorial-section-meta">
            <span className="section-index">04</span>
            <span className="section-tag">شهادات نعتز بها</span>
          </div>
          <div className="editorial-head-row">
            <h2>ماذا يقول عملاؤنا عن جودة التنفيذ؟</h2>
            <p>
              آراء حقيقية من أصحاب محلات الحلويات ومراكز الأشعة وشركات الأدوية.
            </p>
          </div>
        </Reveal>

        <StaggerContainer className="row g-4">
          {TESTIMONIALS.map((item) => (
            <StaggerItem key={item.id} className="col-lg-4 col-md-6">
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="testimonial-editorial-card"
              >
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="testimonial-stars" aria-label={`${item.rating} من 5 نجوم`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <FaStar key={idx} />
                    ))}
                  </div>
                  <span className="testimonial-quote-mark" aria-hidden="true">
                    <FaQuoteRight />
                  </span>
                </div>

                <p className="testimonial-editorial-text">&ldquo;{item.text}&rdquo;</p>

                <div className="testimonial-author">
                  <div className="author-avatar">
                    <IconMapper iconKey={item.iconKey} />
                  </div>
                  <div className="author-info">
                    <h5>{item.name}</h5>
                    <p>{item.role}</p>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
