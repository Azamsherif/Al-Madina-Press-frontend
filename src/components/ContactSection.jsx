import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaCheckCircle,
  FaDirections,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from 'react-icons/fa';
import { COMPANY_INFO, TEAM_CONTACTS } from '../data/siteData';
import { appendLocalMessage, buildWhatsAppUrl } from '../services/api';
import { Reveal } from './motion/MotionPrimitives';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export function ContactSection({ onShowToast }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const isFormValid =
    form.name.trim() &&
    form.email.trim() &&
    form.phone.trim() &&
    form.message.trim();

  const handleSubmitToWhatsApp = (contact) => {
    if (!isFormValid) return;

    appendLocalMessage({
      type: 'نموذج الاتصال',
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
      recipient: contact.shortName,
    });

    const whatsappMessage = `
🔔 *طلب جديد من موقع مطبعة المدينة*
━━━━━━━━━━━━━━━━━━━━━━

👤 *الاسم:* ${form.name.trim()}

📧 *البريد الإلكتروني:* ${form.email.trim()}

📱 *رقم الهاتف:* ${form.phone.trim()}

💬 *الرسالة:*
${form.message.trim()}

━━━━━━━━━━━━━━━━━━━━━━
📅 تاريخ الإرسال: ${new Date().toLocaleString('en-GB')}
    `;

    window.open(
      buildWhatsAppUrl(contact.phone, whatsappMessage),
      '_blank',
      'noopener,noreferrer'
    );

    setFormSubmitted(true);
    setForm(INITIAL_FORM);
    if (onShowToast) {
      onShowToast('success', 'تم إرسال رسالتك وفتح واتساب بنجاح!');
    }

    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="contact-editorial-section">
      <div className="container">
        <Reveal className="editorial-section-head">
          <div className="editorial-section-meta">
            <span className="section-index">06</span>
            <span className="section-tag">ابدأ مشروعك الآن</span>
          </div>
          <div className="editorial-head-row">
            <h2>تواصل مباشر مع فريق التصميم والتنفيذ</h2>
            <p>
              أرسل تفاصيل طلبك وسيتواصل معك المهندس المختص فوراً لتحديد المواصفات والتكلفة.
            </p>
          </div>
        </Reveal>

        <Reveal className="contact-hub-shell">
          <div className="row g-0">
            <div className="col-lg-7">
              <form
                onSubmit={(e) => e.preventDefault()}
                className="contact-hub-form"
              >
                <h4 className="contact-card-title">
                  <FaEnvelope className="me-2 text-gold" />
                  نموذج طلب تسعيرة أو استفسار
                </h4>

                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="contact-label">الاسم الكامل *</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      placeholder="أدخل اسمك"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="contact-label">البريد الإلكتروني *</label>
                    <input
                      type="email"
                      className="form-control form-control-custom"
                      placeholder="name@example.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="contact-label">رقم الهاتف / واتساب *</label>
                    <input
                      type="tel"
                      className="form-control form-control-custom"
                      placeholder="010xxxxxxxx"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="contact-label">تفاصيل المشروع أو الكمية المطلوبة *</label>
                    <textarea
                      rows={5}
                      className="form-control form-control-custom"
                      placeholder="اكتب نوع المطبوعة، المقاس، والكمية التقريبية..."
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <div className="row g-3 mt-3">
                  {[TEAM_CONTACTS.abdullah, TEAM_CONTACTS.ahmed].map((contact) => (
                    <div key={contact.phone} className="col-md-6">
                      <motion.button
                        type="button"
                        whileHover={isFormValid ? { y: -2 } : undefined}
                        whileTap={isFormValid ? { scale: 0.98 } : undefined}
                        onClick={() => handleSubmitToWhatsApp(contact)}
                        disabled={!isFormValid}
                        className="btn-submit w-100"
                      >
                        <FaWhatsapp className="me-2" />
                        إرسال إلى {contact.shortName}
                      </motion.button>
                    </div>
                  ))}
                </div>

                <AnimatePresence>
                  {formSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="alert alert-success mt-3 mb-0 text-center d-flex align-items-center justify-content-center gap-2"
                    >
                      <FaCheckCircle />
                      <span>تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>

            <div className="col-lg-5">
              <div className="contact-hub-aside">
                <div>
                  <h4 className="text-white fw-bold mb-3">بيانات التواصل والموقع</h4>
                  <div className="contact-aside-items">
                    <div className="contact-aside-row">
                      <span className="aside-icon">
                        <FaWhatsapp />
                      </span>
                      <div>
                        <small>واتساب مباشر</small>
                        <a
                          href={`https://wa.me/${TEAM_CONTACTS.abdullah.phone}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          dir="ltr"
                        >
                          {TEAM_CONTACTS.abdullah.displayPhone}
                        </a>
                        <a
                          href={`https://wa.me/${TEAM_CONTACTS.ahmed.phone}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          dir="ltr"
                        >
                          {TEAM_CONTACTS.ahmed.displayPhone}
                        </a>
                      </div>
                    </div>

                    <div className="contact-aside-row">
                      <span className="aside-icon">
                        <FaEnvelope />
                      </span>
                      <div>
                        <small>البريد الإلكتروني</small>
                        <a href={`mailto:${COMPANY_INFO.email}`}>
                          {COMPANY_INFO.email}
                        </a>
                      </div>
                    </div>

                    <div className="contact-aside-row">
                      <span className="aside-icon">
                        <FaMapMarkerAlt />
                      </span>
                      <div>
                        <small>العنوان</small>
                        <span>{COMPANY_INFO.address}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <iframe
                    src={COMPANY_INFO.mapEmbedUrl}
                    title="موقع مطبعة المدينة على الخريطة"
                    width="100%"
                    height="220"
                    className="map-iframe"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <a
                    href={COMPANY_INFO.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-aside-directions mt-3"
                  >
                    <FaDirections className="me-2" />
                    فتح الموقع في خرائط جوجل
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
