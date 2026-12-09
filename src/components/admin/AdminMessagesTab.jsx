import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaCheck,
  FaEnvelope,
  FaEye,
  FaInbox,
  FaTimes,
  FaTrash,
} from 'react-icons/fa';
import { LUXURY_EASE } from '../motion/MotionPrimitives';

export function AdminMessagesTab({
  messages,
  onMarkRead,
  onDeleteMessage,
  onClearAll,
}) {
  const [selectedMessage, setSelectedMessage] = useState(null);

  const openMessage = (msg) => {
    setSelectedMessage(msg);
    if (!msg.read) {
      onMarkRead(msg.id);
    }
  };

  return (
    <div className="content-card">
      <div className="card-header-custom">
        <h4>
          <FaEnvelope className="me-2 text-gold" />
          الرسائل الواردة ({messages.length})
        </h4>
        {messages.length > 0 && (
          <button
            type="button"
            className="btn-admin-danger"
            onClick={onClearAll}
          >
            <FaTrash className="me-2" />
            حذف الكل
          </button>
        )}
      </div>

      {messages.length === 0 ? (
        <div className="empty-state">
          <FaInbox />
          <h4>لا توجد رسائل بعد</h4>
          <p>سيتم عرض جميع الرسائل والاستفسارات الواردة من الموقع هنا</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table admin-table align-middle">
            <thead>
              <tr>
                <th>الاسم</th>
                <th>الهاتف</th>
                <th>النوع / المنتج</th>
                <th>الرسالة</th>
                <th>التاريخ</th>
                <th>إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg) => (
                <tr key={msg.id} className={msg.read ? '' : 'unread-row'}>
                  <td className="fw-bold">
                    {!msg.read && <span className="unread-dot" />}
                    {msg.name}
                  </td>
                  <td dir="ltr" className="text-end">
                    {msg.phone}
                  </td>
                  <td>
                    <span className="badge bg-light text-dark border">
                      {msg.product || msg.type || 'استفسار'}
                    </span>
                  </td>
                  <td>
                    {msg.message
                      ? msg.message.length > 45
                        ? `${msg.message.substring(0, 45)}...`
                        : msg.message
                      : '—'}
                  </td>
                  <td>{msg.date || '—'}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn-admin-primary btn-sm-icon"
                        onClick={() => openMessage(msg)}
                        title="عرض الرسالة"
                      >
                        <FaEye />
                      </button>
                      {!msg.read && (
                        <button
                          type="button"
                          className="btn-admin-success btn-sm-icon"
                          onClick={() => onMarkRead(msg.id)}
                          title="تحديد كمقروء"
                        >
                          <FaCheck />
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn-admin-danger btn-sm-icon"
                        onClick={() => onDeleteMessage(msg.id)}
                        title="حذف"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AnimatePresence>
        {selectedMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="admin-confirm-backdrop"
            onClick={() => setSelectedMessage(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="admin-message-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0 fw-bold">تفاصيل الرسالة</h5>
                <button
                  type="button"
                  className="btn-admin-secondary btn-sm-icon"
                  onClick={() => setSelectedMessage(null)}
                >
                  <FaTimes />
                </button>
              </div>
              <div className="message-detail-body">
                <p>
                  <strong>الاسم:</strong> {selectedMessage.name}
                </p>
                <p>
                  <strong>الهاتف:</strong>{' '}
                  <span dir="ltr">{selectedMessage.phone}</span>
                </p>
                {selectedMessage.email && (
                  <p>
                    <strong>البريد:</strong> {selectedMessage.email}
                  </p>
                )}
                {selectedMessage.product && (
                  <p>
                    <strong>المنتج:</strong> {selectedMessage.product}
                  </p>
                )}
                {selectedMessage.recipient && (
                  <p>
                    <strong>المستلم:</strong> {selectedMessage.recipient}
                  </p>
                )}
                <p>
                  <strong>التاريخ:</strong> {selectedMessage.date}{' '}
                  {selectedMessage.time ? `- ${selectedMessage.time}` : ''}
                </p>
                <div className="message-full-box">
                  {selectedMessage.message}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
