import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaCheckCircle,
  FaInfoCircle,
  FaPaperPlane,
  FaTag,
  FaTimes,
  FaWhatsapp,
} from 'react-icons/fa';
import { TEAM_CONTACTS } from '../data/siteData';
import { appendLocalMessage, buildWhatsAppUrl } from '../services/api';
import { LUXURY_EASE } from './motion/MotionPrimitives';

export function ProductModal({ product, onClose, onShowToast }) {
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [sentSuccess, setSentSuccess] = useState(false);

  useEffect(() => {
    if (!product) return undefined;
    setInquiryForm({ name: '', phone: '', message: '' });
    setSentSuccess(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  const isFormValid =
    inquiryForm.name.trim().length > 0 && inquiryForm.phone.trim().length > 0;

  const handleSendInquiry = (contact) => {
    if (!product || !isFormValid) return;

    appendLocalMessage({
      type: 'استفسار عن منتج',
      name: inquiryForm.name.trim(),
      phone: inquiryForm.phone.trim(),
      message: inquiryForm.message.trim() || 'استفسار عن المنتج',
      product: product.title,
      category: product.category,
      recipient: contact.shortName,
    });

    const whatsappMessage = `
🔔 *استفسار عن منتج من موقع مطبعة المدينة*
━━━━━━━━━━━━━━━━━━━━━━

📦 *المنتج:* ${product.title}
🏷️ *الفئة:* ${product.category}

👤 *اسم المستفسر:* ${inquiryForm.name.trim()}
📱 *رقم الهاتف:* ${inquiryForm.phone.trim()}

${inquiryForm.message.trim() ? `💬 *ملاحظات:*\n${inquiryForm.message.trim()}` : ''}

━━━━━━━━━━━━━━━━━━━━━━
📅 تاريخ الاستفسار: ${new Date().toLocaleString('en-GB')}
    `;

    window.open(
      buildWhatsAppUrl(contact.phone, whatsappMessage),
      '_blank',
      'noopener,noreferrer'
    );
    setSentSuccess(true);
    if (onShowToast) {
      onShowToast('success', 'تم تجهيز الاستفسار وتحويلك إلى واتساب بنجاح');
    }
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="product-modal"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="product-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="إغلاق النافذة"
            >
              <FaTimes />
            </button>

            <div className="row g-4 align-items-start">
              <div className="col-lg-6">
                <div className="modal-image-wrap">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="modal-product-image"
                  />
                </div>
              </div>

              <div className="col-lg-6">
                <span className="product-category-badge">
                  <FaTag className="me-2" />
                  {product.category}
                </span>

                <h3 id="product-modal-title" className="modal-product-title">
                  {product.title}
                </h3>

                {product.description && (
                  <p className="modal-product-desc">{product.description}</p>
                )}

                {product.details && (
                  <div className="product-details-list">
                    <h5>
                      <FaInfoCircle className="me-2 text-gold" />
                      المواصفات والتفاصيل:
                    </h5>
                    <p>{product.details}</p>
                  </div>
                )}

                <div className="inquiry-form mt-4">
                  <h5 className="inquiry-title">
                    <FaPaperPlane className="me-2 text-gold" />
                    اطلب عرض سعر أو استفسر الآن:
                  </h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <input
                        type="text"
                        className="form-control form-control-custom"
                        placeholder="الاسم *"
                        value={inquiryForm.name}
                        onChange={(e) =>
                          setInquiryForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="tel"
                        className="form-control form-control-custom"
                        placeholder="رقم الهاتف *"
                        value={inquiryForm.phone}
                        onChange={(e) =>
                          setInquiryForm((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        required
                      />
                    </div>
                    <div className="col-12">
                      <textarea
                        rows={3}
                        className="form-control form-control-custom"
                        placeholder="ملاحظات إضافية أو الكمية المطلوبة (اختياري)"
                        value={inquiryForm.message}
                        onChange={(e) =>
                          setInquiryForm((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="row g-3 mt-2">
                  {[TEAM_CONTACTS.abdullah, TEAM_CONTACTS.ahmed].map((contact) => (
                    <div key={contact.phone} className="col-md-6">
                      <motion.button
                        type="button"
                        whileHover={isFormValid ? { y: -2 } : undefined}
                        whileTap={isFormValid ? { scale: 0.98 } : undefined}
                        onClick={() => handleSendInquiry(contact)}
                        disabled={!isFormValid}
                        className="btn-submit w-100"
                      >
                        <FaWhatsapp className="me-2" />
                        {contact.name}
                      </motion.button>
                    </div>
                  ))}
                </div>

                <AnimatePresence>
                  {sentSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="alert alert-success mt-3 mb-0 d-flex align-items-center gap-2"
                    >
                      <FaCheckCircle />
                      <span>تم حفظ الاستفسار وفتح محادثة واتساب بنجاح.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
