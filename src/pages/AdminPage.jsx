import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaBars,
  FaCog,
  FaEnvelope,
  FaGlobe,
  FaImages,
  FaPlusCircle,
  FaSignOutAlt,
  FaTachometerAlt,
  FaThLarge,
  FaUserCircle,
} from 'react-icons/fa';
import {
  clearAllMessageRecords,
  createPortfolioItem,
  deleteMessageRecord,
  deletePortfolioItem,
  fetchMessages,
  fetchPortfolioItems,
  saveLocalMessages,
  updatePortfolioItem,
} from '../services/api';
import { Toast } from '../components/Toast';
import { AdminLogin } from '../components/admin/AdminLogin';
import { ConfirmDialog } from '../components/admin/ConfirmDialog';
import { AdminDashboardTab } from '../components/admin/AdminDashboardTab';
import { AdminProductsTab } from '../components/admin/AdminProductsTab';
import { AdminProductFormTab } from '../components/admin/AdminProductFormTab';
import { AdminMessagesTab } from '../components/admin/AdminMessagesTab';
import { AdminSettingsTab } from '../components/admin/AdminSettingsTab';
import { LUXURY_EASE } from '../components/motion/MotionPrimitives';

const EMPTY_PRODUCT = {
  title: '',
  category: '',
  image: '',
  description: '',
  details: '',
};

export function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem('adminLoggedIn') === 'true'
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [products, setProducts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [formData, setFormData] = useState(EMPTY_PRODUCT);
  const [editingId, setEditingId] = useState(null);

  const [toast, setToast] = useState({ show: false, type: 'success', message: '' });
  const [confirmState, setConfirmState] = useState({
    open: false,
    title: '',
    message: '',
    onConfirm: null,
  });

  const showToast = useCallback((type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3200);
  }, []);

  const loadAdminData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [{ items }, loadedMessages] = await Promise.all([
        fetchPortfolioItems({ strict: false }),
        fetchMessages(),
      ]);
      setProducts(items);
      setMessages(loadedMessages);
    } catch {
      showToast('danger', 'فشل في تحميل البيانات. تأكد من الاتصال بالسيرفر.');
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (!localStorage.getItem('adminUsername')) {
      localStorage.setItem('adminUsername', 'admin');
      localStorage.setItem('adminPassword', 'admin123');
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadAdminData();
    }
  }, [isAuthenticated, loadAdminData]);

  const unreadCount = messages.filter((m) => !m.read).length;

  const pageTitles = {
    dashboard: 'لوحة المعلومات',
    products: 'إدارة المنتجات',
    add: editingId ? 'تعديل المنتج' : 'إضافة منتج جديد',
    messages: 'الرسائل الواردة',
    settings: 'إعدادات الحساب',
  };

  const openAddProduct = () => {
    setEditingId(null);
    setFormData(EMPTY_PRODUCT);
    setCurrentTab('add');
    setSidebarOpen(false);
  };

  const handleEditProduct = (product) => {
    setEditingId(product.id);
    setFormData({
      title: product.title || '',
      category: product.category || '',
      image: product.image || '',
      description: product.description || '',
      details: product.details || '',
    });
    setCurrentTab('add');
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.category || !formData.image) {
      showToast('danger', 'يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        ...formData,
        date: new Date().toLocaleDateString('ar-SA'),
      };

      if (editingId) {
        const updated = await updatePortfolioItem(editingId, payload);
        setProducts((prev) =>
          prev.map((p) => (p.id === editingId ? updated : p))
        );
        showToast('success', 'تم تحديث المنتج بنجاح!');
      } else {
        const created = await createPortfolioItem(payload);
        setProducts((prev) => [created, ...prev]);
        showToast('success', 'تم إضافة المنتج بنجاح!');
      }

      setEditingId(null);
      setFormData(EMPTY_PRODUCT);
      setCurrentTab('products');
    } catch {
      showToast('danger', 'حدث خطأ أثناء حفظ المنتج. تأكد من اتصال السيرفر.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleRequestDeleteProduct = (product) => {
    setConfirmState({
      open: true,
      title: 'حذف المنتج',
      message: `هل أنت متأكد من حذف "${product.title}" نهائياً؟`,
      onConfirm: async () => {
        setConfirmState((s) => ({ ...s, open: false }));
        try {
          await deletePortfolioItem(product.id);
          setProducts((prev) => prev.filter((p) => p.id !== product.id));
          showToast('success', 'تم حذف المنتج بنجاح');
        } catch {
          showToast('danger', 'حدث خطأ أثناء حذف المنتج');
        }
      },
    });
  };

  const handleMarkMessageRead = (id) => {
    setMessages((prev) => {
      const updated = prev.map((m) => (m.id === id ? { ...m, read: true } : m));
      saveLocalMessages(updated);
      return updated;
    });
  };

  const handleDeleteMessage = (id) => {
    setConfirmState({
      open: true,
      title: 'حذف الرسالة',
      message: 'هل أنت متأكد من حذف هذه الرسالة؟',
      onConfirm: async () => {
        setConfirmState((s) => ({ ...s, open: false }));
        const updated = await deleteMessageRecord(id);
        setMessages(updated);
        showToast('success', 'تم حذف الرسالة بنجاح');
      },
    });
  };

  const handleClearAllMessages = () => {
    setConfirmState({
      open: true,
      title: 'حذف جميع الرسائل',
      message: 'هل أنت متأكد من مسح جميع الرسائل الواردة؟ لا يمكن التراجع عن هذا الإجراء.',
      onConfirm: async () => {
        setConfirmState((s) => ({ ...s, open: false }));
        const updated = await clearAllMessageRecords();
        setMessages(updated);
        showToast('success', 'تم حذف جميع الرسائل بنجاح');
      },
    });
  };

  const handleLogout = () => {
    setConfirmState({
      open: true,
      title: 'تسجيل الخروج',
      message: 'هل ترغب في تسجيل الخروج من لوحة الإدارة؟',
      onConfirm: () => {
        setConfirmState((s) => ({ ...s, open: false }));
        sessionStorage.removeItem('adminLoggedIn');
        setIsAuthenticated(false);
      },
    });
  };

  if (!isAuthenticated) {
    return (
      <>
        <Toast
          toast={toast}
          onClose={() => setToast((prev) => ({ ...prev, show: false }))}
        />
        <AdminLogin
          onLoginSuccess={() => {
            setIsAuthenticated(true);
            showToast('success', 'تم تسجيل الدخول بنجاح!');
          }}
        />
      </>
    );
  }

  return (
    <div className="admin-shell">
      <Toast
        toast={toast}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
      />

      <ConfirmDialog
        open={confirmState.open}
        title={confirmState.title}
        message={confirmState.message}
        confirmLabel="تأكيد"
        onConfirm={confirmState.onConfirm}
        onCancel={() => setConfirmState((s) => ({ ...s, open: false }))}
      />

      {sidebarOpen && (
        <div
          className="sidebar-overlay active"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <button
        type="button"
        className="sidebar-toggle"
        onClick={() => setSidebarOpen((prev) => !prev)}
        aria-label="فتح قائمة الإدارة"
      >
        <FaBars />
      </button>

      <aside className={`admin-sidebar ${sidebarOpen ? 'active' : ''}`}>
        <div className="logo">
          <img src="/logo-new.png" alt="مطبعة المدينة" />
          <span>لوحة الإدارة</span>
        </div>

        <ul className="sidebar-menu">
          <li>
            <button
              type="button"
              className={currentTab === 'dashboard' ? 'active' : ''}
              onClick={() => {
                setCurrentTab('dashboard');
                setSidebarOpen(false);
              }}
            >
              <FaThLarge />
              <span>لوحة المعلومات</span>
            </button>
          </li>

          <li>
            <button
              type="button"
              className={currentTab === 'products' ? 'active' : ''}
              onClick={() => {
                setCurrentTab('products');
                setSidebarOpen(false);
              }}
            >
              <FaImages />
              <span>إدارة المنتجات</span>
            </button>
          </li>

          <li>
            <button
              type="button"
              className={currentTab === 'add' ? 'active' : ''}
              onClick={openAddProduct}
            >
              <FaPlusCircle />
              <span>{editingId ? 'تعديل المنتج' : 'إضافة منتج جديد'}</span>
            </button>
          </li>

          <li>
            <button
              type="button"
              className={currentTab === 'messages' ? 'active' : ''}
              onClick={() => {
                setCurrentTab('messages');
                setSidebarOpen(false);
              }}
            >
              <FaEnvelope />
              <span>الرسائل</span>
              {unreadCount > 0 && (
                <span className="admin-unread-badge">{unreadCount}</span>
              )}
            </button>
          </li>

          <li>
            <Link to="/">
              <FaGlobe />
              <span>عرض الموقع</span>
            </Link>
          </li>

          <li>
            <button
              type="button"
              className={currentTab === 'settings' ? 'active' : ''}
              onClick={() => {
                setCurrentTab('settings');
                setSidebarOpen(false);
              }}
            >
              <FaCog />
              <span>إعدادات الحساب</span>
            </button>
          </li>

          <li className="sidebar-logout-item">
            <button type="button" className="logout-btn" onClick={handleLogout}>
              <FaSignOutAlt />
              <span>تسجيل الخروج</span>
            </button>
          </li>
        </ul>
      </aside>

      <main className="admin-main-content">
        <div className="admin-top-bar">
          <h2>
            <FaTachometerAlt className="me-2 text-gold" />
            {pageTitles[currentTab] || 'لوحة الإدارة'}
          </h2>
          <div className="admin-user-pill">
            <FaUserCircle />
            <span>المدير العام</span>
          </div>
        </div>

        {isLoading ? (
          <div className="admin-loading-box">
            <div className="admin-spinner" />
            <p className="mt-3 text-muted">جاري تحميل بيانات اللوحة...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
            >
              {currentTab === 'dashboard' && (
                <AdminDashboardTab
                  products={products}
                  messages={messages}
                  onNavigateTab={setCurrentTab}
                  onOpenAddProduct={openAddProduct}
                />
              )}

              {currentTab === 'products' && (
                <AdminProductsTab
                  products={products}
                  onOpenAdd={openAddProduct}
                  onEditProduct={handleEditProduct}
                  onRequestDelete={handleRequestDeleteProduct}
                />
              )}

              {currentTab === 'add' && (
                <AdminProductFormTab
                  formData={formData}
                  setFormData={setFormData}
                  isEditMode={Boolean(editingId)}
                  isSaving={isSaving}
                  onSave={handleSaveProduct}
                  onCancelEdit={() => {
                    setEditingId(null);
                    setFormData(EMPTY_PRODUCT);
                    setCurrentTab('products');
                  }}
                  onReset={() => setFormData(EMPTY_PRODUCT)}
                  onShowToast={showToast}
                />
              )}

              {currentTab === 'messages' && (
                <AdminMessagesTab
                  messages={messages}
                  onMarkRead={handleMarkMessageRead}
                  onDeleteMessage={handleDeleteMessage}
                  onClearAll={handleClearAllMessages}
                />
              )}

              {currentTab === 'settings' && (
                <AdminSettingsTab onShowToast={showToast} />
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}
