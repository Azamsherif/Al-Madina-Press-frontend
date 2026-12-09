import React, { useState } from 'react';
import { FaCog, FaKey, FaSave } from 'react-icons/fa';

export function AdminSettingsTab({ onShowToast }) {
  const [form, setForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const currentStored = localStorage.getItem('adminPassword') || 'admin123';

    if (form.currentPassword !== currentStored) {
      onShowToast('danger', 'كلمة المرور الحالية غير صحيحة');
      return;
    }

    if (!form.newPassword || form.newPassword.length < 6) {
      onShowToast('danger', 'كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      onShowToast('danger', 'كلمة المرور الجديدة وتأكيدها غير متطابقتين');
      return;
    }

    localStorage.setItem('adminPassword', form.newPassword);
    setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    onShowToast('success', 'تم تغيير كلمة المرور بنجاح!');
  };

  return (
    <div className="content-card">
      <div className="card-header-custom">
        <h4>
          <FaCog className="me-2 text-gold" />
          إعدادات الحساب
        </h4>
      </div>

      <div className="row">
        <div className="col-lg-6">
          <h5 className="mb-3 fw-bold">
            <FaKey className="me-2 text-gold" />
            تغيير كلمة المرور
          </h5>

          <form onSubmit={handleSubmit}>
            <div className="admin-form-group">
              <label>كلمة المرور الحالية *</label>
              <input
                type="password"
                value={form.currentPassword}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, currentPassword: e.target.value }))
                }
                placeholder="أدخل كلمة المرور الحالية"
                required
              />
            </div>

            <div className="admin-form-group">
              <label>كلمة المرور الجديدة *</label>
              <input
                type="password"
                value={form.newPassword}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, newPassword: e.target.value }))
                }
                placeholder="أدخل كلمة المرور الجديدة (6 أحرف على الأقل)"
                minLength={6}
                required
              />
            </div>

            <div className="admin-form-group">
              <label>تأكيد كلمة المرور الجديدة *</label>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, confirmPassword: e.target.value }))
                }
                placeholder="أعد إدخال كلمة المرور الجديدة"
                required
              />
            </div>

            <button type="submit" className="btn-admin-success">
              <FaSave className="me-2" />
              حفظ كلمة المرور
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
