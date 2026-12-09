import React, { useRef, useState } from 'react';
import {
  FaCloudUploadAlt,
  FaPlusCircle,
  FaRedo,
  FaSave,
  FaTimes,
  FaUpload,
} from 'react-icons/fa';
import { ADMIN_CATEGORIES } from '../../data/siteData';
import { uploadProductImage } from '../../services/api';

export function AdminProductFormTab({
  formData,
  setFormData,
  isEditMode,
  isSaving,
  onSave,
  onCancelEdit,
  onReset,
  onShowToast,
}) {
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const url = await uploadProductImage(file);
      setFormData((prev) => ({ ...prev, image: url }));
      onShowToast('success', 'تم رفع الصورة بنجاح!');
    } catch {
      onShowToast('danger', 'حدث خطأ أثناء رفع الصورة.');
    } finally {
      setIsUploading(false);
      event.target.value = '';
    }
  };

  return (
    <div className="content-card">
      <div className="card-header-custom">
        <h4>
          <FaPlusCircle className="me-2 text-gold" />
          {isEditMode ? 'تعديل بيانات المنتج' : 'إضافة منتج جديد'}
        </h4>
      </div>

      <form onSubmit={onSave}>
        <div className="row g-3">
          <div className="col-md-6">
            <div className="admin-form-group">
              <label>عنوان المنتج *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, title: e.target.value }))
                }
                placeholder="مثال: علبة حلويات فاخرة"
                required
              />
            </div>
          </div>

          <div className="col-md-6">
            <div className="admin-form-group">
              <label>الفئة *</label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, category: e.target.value }))
                }
                required
              >
                <option value="">اختر الفئة</option>
                {ADMIN_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="col-12">
            <div className="admin-form-group">
              <label>رابط الصورة (URL) أو ارفع صورة *</label>
              <div className="d-flex gap-2 flex-wrap align-items-center">
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, image: e.target.value }))
                  }
                  placeholder="https://example.com/image.jpg"
                  className="flex-fill"
                  style={{ minWidth: 220 }}
                  required
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="d-none"
                  onChange={handleFileChange}
                />
                <button
                  type="button"
                  className="btn-admin-secondary"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                >
                  <FaUpload className="me-2" />
                  {isUploading ? 'جاري الرفع...' : 'رفع صورة'}
                </button>
              </div>
            </div>
          </div>

          <div className="col-12">
            <div className="admin-form-group">
              <label>معاينة الصورة</label>
              <div className={`upload-area ${formData.image ? 'has-image' : ''}`}>
                {formData.image ? (
                  <img
                    src={formData.image}
                    alt="معاينة المنتج"
                    className="upload-preview"
                  />
                ) : (
                  <div className="upload-placeholder">
                    <FaCloudUploadAlt />
                    <p>لم يتم اختيار صورة بعد</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-12">
            <div className="admin-form-group">
              <label>وصف المنتج (اختياري)</label>
              <textarea
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="وصف قصير عن المنتج..."
              />
            </div>
          </div>

          <div className="col-12">
            <div className="admin-form-group">
              <label>تفاصيل المنتج والمواصفات (اختياري)</label>
              <textarea
                rows={4}
                value={formData.details}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, details: e.target.value }))
                }
                placeholder="الخامات، المقاسات، التشطيب..."
              />
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-3 mt-3">
          <button
            type="submit"
            className="btn-admin-success"
            disabled={isSaving || isUploading}
          >
            <FaSave className="me-2" />
            {isSaving
              ? 'جاري الحفظ...'
              : isEditMode
                ? 'تحديث المنتج'
                : 'حفظ المنتج'}
          </button>

          {isEditMode ? (
            <button
              type="button"
              className="btn-admin-secondary"
              onClick={onCancelEdit}
            >
              <FaTimes className="me-2" />
              إلغاء التعديل
            </button>
          ) : (
            <button
              type="button"
              className="btn-admin-primary"
              onClick={onReset}
            >
              <FaRedo className="me-2" />
              إعادة تعيين
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
