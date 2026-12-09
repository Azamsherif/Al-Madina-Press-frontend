import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaArrowRight,
  FaExclamationCircle,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaSignInAlt,
  FaUser,
} from 'react-icons/fa';
import { LUXURY_EASE } from '../motion/MotionPrimitives';

export function AdminLogin({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const validUsername = localStorage.getItem('adminUsername') || 'admin';
    const validPassword = localStorage.getItem('adminPassword') || 'admin123';

    if (username === validUsername && password === validPassword) {
      sessionStorage.setItem('adminLoggedIn', 'true');
      setError('');
      onLoginSuccess();
    } else {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة');
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <div className="login-screen">
      <motion.div
        key={shakeKey}
        initial={{ opacity: 0, y: 28 }}
        animate={
          error
            ? { opacity: 1, y: 0, x: [0, -10, 10, -8, 8, 0] }
            : { opacity: 1, y: 0 }
        }
        transition={{ duration: error ? 0.45 : 0.55, ease: LUXURY_EASE }}
        className="login-box"
      >
        <div className="login-logo">
          <img src="/logo-new.png" alt="مطبعة المدينة" />
          <h2>لوحة الإدارة</h2>
          <p>مطبعة المدينة - تسجيل الدخول</p>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="login-error"
            >
              <FaExclamationCircle />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="admin-username">
              <FaUser className="me-2" />
              اسم المستخدم
            </label>
            <input
              id="admin-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="أدخل اسم المستخدم"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="admin-password">
              <FaLock className="me-2" />
              كلمة المرور
            </label>
            <div className="password-toggle">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="أدخل كلمة المرور"
                required
              />
              <button
                type="button"
                className="toggle-icon-btn"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="login-btn"
          >
            <FaSignInAlt className="me-2" />
            تسجيل الدخول
          </motion.button>
        </form>

        <div className="login-footer">
          <Link to="/">
            <FaArrowRight className="me-2" />
            العودة للموقع الرئيسي
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
