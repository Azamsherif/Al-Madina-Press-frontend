import React from 'react';
import { motion } from 'framer-motion';
import { FaBoxOpen, FaChartLine, FaEnvelope, FaPlus, FaTags } from 'react-icons/fa';
import { ADMIN_CATEGORIES } from '../../data/siteData';
import { LUXURY_EASE } from '../motion/MotionPrimitives';

export function AdminDashboardTab({
  products,
  messages,
  onNavigateTab,
  onOpenAddProduct,
}) {
  const totalProducts = products.length;
  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div>
      <div className="stats-grid">
        <motion.div
          whileHover={{ y: -5 }}
          className="stat-card"
          onClick={() => onNavigateTab('products')}
        >
          <FaBoxOpen className="stat-card-icon" />
          <h3>{totalProducts}</h3>
          <p>إجمالي المنتجات</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="stat-card"
          onClick={() => onNavigateTab('messages')}
        >
          <FaEnvelope className="stat-card-icon" />
          <h3>{messages.length}</h3>
          <p>الرسائل الواردة ({unreadCount} غير مقروءة)</p>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="stat-card">
          <FaTags className="stat-card-icon" />
          <h3>{ADMIN_CATEGORIES.length}</h3>
          <p>الفئات النشطة</p>
        </motion.div>
      </div>

      <div className="content-card">
        <div className="card-header-custom">
          <h4>
            <FaChartLine className="me-2 text-gold" />
            توزيع المنتجات حسب الفئة
          </h4>
          <button
            type="button"
            className="btn-admin-primary"
            onClick={onOpenAddProduct}
          >
            <FaPlus className="me-2" />
            إضافة منتج
          </button>
        </div>

        <div className="row g-3">
          {ADMIN_CATEGORIES.map((category) => {
            const count = products.filter((p) => p.category === category).length;
            const percent =
              totalProducts > 0 ? Math.round((count / totalProducts) * 100) : 0;

            return (
              <div key={category} className="col-md-6 col-lg-3">
                <div className="category-stat-box">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-bold">{category}</span>
                    <span className="category-count-pill">{count}</span>
                  </div>
                  <div className="category-progress-track">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percent}%` }}
                      transition={{ duration: 0.6, ease: LUXURY_EASE }}
                      className="category-progress-fill"
                    />
                  </div>
                  <small className="text-muted mt-2 d-block">
                    {percent}% من إجمالي الأعمال
                  </small>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
