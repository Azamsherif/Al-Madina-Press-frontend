import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';

const VARIANT_CONFIG = {
  success: {
    icon: FaCheckCircle,
    className: 'toast-banner toast-success',
  },
  danger: {
    icon: FaExclamationCircle,
    className: 'toast-banner toast-danger',
  },
  info: {
    icon: FaInfoCircle,
    className: 'toast-banner toast-info',
  },
};

export function Toast({ toast, onClose }) {
  const variant = VARIANT_CONFIG[toast?.type] || VARIANT_CONFIG.info;
  const Icon = variant.icon;

  return (
    <AnimatePresence>
      {toast?.show && (
        <motion.div
          initial={{ opacity: 0, y: -24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.28 }}
          className={variant.className}
          role="status"
          aria-live="polite"
        >
          <Icon className="toast-icon" />
          <span className="toast-message">{toast.message}</span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="toast-close"
              aria-label="إغلاق التنبيه"
            >
              <FaTimes />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
