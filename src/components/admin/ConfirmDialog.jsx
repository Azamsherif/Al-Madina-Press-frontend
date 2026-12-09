import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaExclamationTriangle } from 'react-icons/fa';
import { LUXURY_EASE } from '../motion/MotionPrimitives';

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'تأكيد الحذف',
  onConfirm,
  onCancel,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="admin-confirm-backdrop"
          onClick={onCancel}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            className="admin-confirm-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-confirm-icon">
              <FaExclamationTriangle />
            </div>
            <h4>{title}</h4>
            <p>{message}</p>
            <div className="d-flex justify-content-center gap-3 mt-4">
              <button
                type="button"
                onClick={onConfirm}
                className="btn-admin-danger"
              >
                {confirmLabel}
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="btn-admin-secondary"
              >
                إلغاء
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
