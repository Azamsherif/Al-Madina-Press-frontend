import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaBoxOpen,
  FaCalendar,
  FaEdit,
  FaList,
  FaPlus,
  FaSearch,
  FaTag,
  FaTrash,
} from 'react-icons/fa';
import { PORTFOLIO_CATEGORIES } from '../../data/siteData';

const FALLBACK_SVG =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200"%3E%3Crect fill="%23e9ecef" width="300" height="200"/%3E%3Ctext fill="%236c757d" font-family="Arial" font-size="16" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3ENo Image%3C/text%3E%3C/svg%3E';

export function AdminProductsTab({
  products,
  onOpenAdd,
  onEditProduct,
  onRequestDelete,
}) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('الكل');

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = categoryFilter === 'الكل' || p.category === categoryFilter;
      const queryOk =
        !q ||
        (p.title && p.title.toLowerCase().includes(q)) ||
        (p.description && p.description.toLowerCase().includes(q));
      return catOk && queryOk;
    });
  }, [products, search, categoryFilter]);

  return (
    <div className="content-card">
      <div className="card-header-custom flex-wrap gap-3">
        <h4>
          <FaList className="me-2 text-gold" />
          المنتجات المضافة ({filteredProducts.length})
        </h4>

        <div className="d-flex flex-wrap gap-2 align-items-center">
          <div className="admin-search-box">
            <FaSearch />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="بحث في المنتجات..."
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="admin-select-filter"
          >
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn-admin-primary"
            onClick={onOpenAdd}
          >
            <FaPlus className="me-2" />
            إضافة منتج
          </button>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <FaBoxOpen />
          <h4>لا توجد منتجات مطابقة</h4>
          <p>ابدأ بإضافة منتج جديد أو عدّل معايير البحث</p>
          <button
            type="button"
            className="btn-admin-success mt-3"
            onClick={onOpenAdd}
          >
            <FaPlus className="me-2" />
            إضافة منتج جديد
          </button>
        </div>
      ) : (
        <motion.div layout className="products-grid">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -4 }}
                className="product-card"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="product-image"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_SVG;
                  }}
                />
                <div className="product-info">
                  <h5>{product.title}</h5>
                  <p className="product-category">
                    <FaTag className="me-1" />
                    {product.category}
                  </p>
                  {product.description && (
                    <p className="product-desc-snippet">
                      {product.description.length > 70
                        ? `${product.description.substring(0, 70)}...`
                        : product.description}
                    </p>
                  )}
                  {product.date && (
                    <small className="text-muted d-block mb-2">
                      <FaCalendar className="me-1" />
                      {product.date}
                    </small>
                  )}
                  <div className="product-actions">
                    <button
                      type="button"
                      className="btn-admin-warning flex-fill"
                      onClick={() => onEditProduct(product)}
                    >
                      <FaEdit /> تعديل
                    </button>
                    <button
                      type="button"
                      className="btn-admin-danger flex-fill"
                      onClick={() => onRequestDelete(product)}
                    >
                      <FaTrash /> حذف
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
