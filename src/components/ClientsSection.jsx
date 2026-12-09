import React from 'react';
import { motion } from 'framer-motion';
import { CLIENT_SECTORS, WORKFLOW_STEPS } from '../data/siteData';
import { IconMapper } from './IconMapper';
import { Reveal, StaggerContainer, StaggerItem } from './motion/MotionPrimitives';

export function ClientsSection() {
  return (
    <section id="clients" className="clients-wrapper-section">
      <div className="container">
        <div className="clients-obsidian-panel">
          <Reveal className="editorial-section-head editorial-head-dark">
            <div className="editorial-section-meta">
              <span className="section-index section-index-dark">03</span>
              <span className="section-tag section-tag-dark">قطاعات نخدمها بثقة</span>
            </div>
            <div className="editorial-head-row">
              <h2>شركاء النجاح في كبرى القطاعات</h2>
              <p>
                نفخر بتقديم حلول تغليف وطباعة متخصصة تلبي اشتراطات الجودة والسلامة.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className="row g-4">
            {CLIENT_SECTORS.map((sector) => (
              <StaggerItem key={sector.id} className="col-lg-4 col-md-6">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="sector-glass-card"
                >
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="sector-glass-icon">
                      <IconMapper iconKey={sector.iconKey} />
                    </div>
                    <span className="sector-glass-tag">{sector.tag}</span>
                  </div>
                  <h4>{sector.title}</h4>
                  <p>{sector.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="workflow-divider" />

          <Reveal delay={0.1} className="workflow-header">
            <span className="workflow-kicker">منهجية التنفيذ</span>
            <h3>كيف تتحول فكرتك إلى منتج مطبوع؟</h3>
          </Reveal>

          <StaggerContainer className="row g-3 mt-1">
            {WORKFLOW_STEPS.map((item) => (
              <StaggerItem key={item.step} className="col-lg-3 col-sm-6">
                <div className="workflow-step-card">
                  <span className="workflow-step-num">{item.step}</span>
                  <h5>{item.title}</h5>
                  <p>{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
