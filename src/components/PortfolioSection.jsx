import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaArrowUp, FaBoxOpen, FaSearch, FaSearchPlus } from 'react-icons/fa';
import { PORTFOLIO_CATEGORIES } from '../data/siteData';
import { fetchPortfolioItems } from '../services/api';
import { LUXURY_EASE, Reveal } from './motion/MotionPrimitives';
import { ProductModal } from './ProductModal';

export function PortfolioSection({ onShowToast }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('الكل');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetchPortfolioItems()
      .then(({ items: loaded }) => {
        if (mounted) {
          setItems(loaded);
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        activeFilter === 'الكل' || item.category === activeFilter;
      const matchesQuery =
        !query ||
        (item.title && item.title.toLowerCase().includes(query)) ||
        (item.category && item.category.toLowerCase().includes(query)) ||
        (item.description && item.description.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [items, activeFilter, searchQuery]);

  return (
    <section id="portfolio" className="portfolio-editorial-section">
      <div className="container">
        <Reveal className="editorial-section-head">
          <div className="editorial-section-meta">
            <span className="section-index">05</span>
            <span className="section-tag">نماذج حقيقية من إنتاجنا</span>
          </div>
          <div className="editorial-head-row">
            <h2>معرض الأعمال والمشاريع</h2>
            <p>
              اضغط على أي عمل لعرض تفاصيل الخامات والمقاسات وطلب تسعيرة مباشرة.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="portfolio-toolbar">
          <div className="portfolio-segmented" role="tablist" aria-label="تصنيف الأعمال">
            {PORTFOLIO_CATEGORIES.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`segment-btn ${isActive ? 'active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSegmentPill"
                      className="segment-pill-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="position-relative" style={{ zIndex: 1 }}>
                    {filter}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="portfolio-search-wrap">
            <FaSearch className="portfolio-search-icon" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم المنتج..."
              className="form-control portfolio-search-input"
              aria-label="بحث في معرض الأعمال"
            />
          </div>
        </Reveal>

        {loading ? (
          <div className="row g-4">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div key={idx} className="col-lg-4 col-md-6">
                <div className="portfolio-skeleton skeleton-shimmer" />
              </div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="portfolio-empty-state"
          >
            <FaBoxOpen />
            <h4>لا توجد أعمال مطابقة للبحث</h4>
            <p>جرّب اختيار تصنيف آخر أو مسح كلمة البحث.</p>
          </motion.div>
        ) : (
          <motion.div layout className="row g-4">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="col-lg-4 col-md-6"
                >
                  <motion.article
                    whileHover={{ y: -6 }}
                    className="gallery-card"
                    onClick={() => setSelectedProduct(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProduct(item);
                      }
                    }}
                    aria-label={`عرض تفاصيل ${item.title}`}
                  >
                    <div className="gallery-media">
                      <img src={item.image} alt={item.title} loading="lazy" />
                      <span className="gallery-category-chip">{item.category}</span>
                      <div className="gallery-hover-zoom">
                        <FaSearchPlus />
                      </div>
                    </div>
                    <div className="gallery-card-body">
                      <div>
                        <h5>{item.title}</h5>
                        {item.description && (
                          <p>
                            {item.description.length > 65
                              ? `${item.description.substring(0, 65)}...`
                              : item.description}
                          </p>
                        )}
                      </div>
                      <span className="gallery-open-circle" aria-hidden="true">
                        <FaArrowUp style={{ transform: 'rotate(-45deg)' }} />
                      </span>
                    </div>
                  </motion.article>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onShowToast={onShowToast}
      />
    </section>
  );
}
