import { FALLBACK_PORTFOLIO_ITEMS } from '../data/siteData';

export const API_URL = 'https://al-madina-press-backend.onrender.com/api';
const REQUEST_TIMEOUT_MS = 8000;

async function fetchWithTimeout(url, options = {}, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    return response;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchPortfolioItems({ strict = false } = {}) {
  try {
    const response = await fetchWithTimeout(`${API_URL}/portfolio`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    if (Array.isArray(data) && data.length > 0) {
      return { items: data, isFallback: false };
    }
    if (strict) {
      return { items: Array.isArray(data) ? data : [], isFallback: false };
    }
    return { items: FALLBACK_PORTFOLIO_ITEMS, isFallback: true };
  } catch (error) {
    if (strict) {
      throw error;
    }
    return { items: FALLBACK_PORTFOLIO_ITEMS, isFallback: true };
  }
}

export async function createPortfolioItem(productData) {
  const response = await fetchWithTimeout(`${API_URL}/portfolio`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  if (!response.ok) {
    throw new Error('فشل في إضافة المنتج');
  }
  return response.json();
}

export async function updatePortfolioItem(id, productData) {
  const response = await fetchWithTimeout(`${API_URL}/portfolio/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  if (!response.ok) {
    throw new Error('فشل في تحديث المنتج');
  }
  return response.json();
}

export async function deletePortfolioItem(id) {
  const response = await fetchWithTimeout(`${API_URL}/portfolio/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('فشل في حذف المنتج');
  }
  return true;
}

export async function uploadProductImage(file) {
  const formData = new FormData();
  formData.append('image', file);
  const response = await fetchWithTimeout(
    `${API_URL}/upload`,
    {
      method: 'POST',
      body: formData,
    },
    15000
  );
  const data = await response.json();
  if (!response.ok || !data.url) {
    throw new Error('فشل في رفع الصورة');
  }
  return data.url;
}

const MESSAGES_STORAGE_KEY = 'contactMessages';

export function getLocalMessages() {
  try {
    const raw = localStorage.getItem(MESSAGES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveLocalMessages(messages) {
  localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages));
}

export function appendLocalMessage(entry) {
  const messages = getLocalMessages();
  const now = new Date();
  const record = {
    id: Date.now(),
    timestamp: now.toISOString(),
    date: now.toLocaleDateString('ar-EG'),
    time: now.toLocaleTimeString('ar-EG'),
    read: false,
    ...entry,
  };
  messages.unshift(record);
  saveLocalMessages(messages);
  return record;
}

export async function fetchMessages() {
  try {
    const response = await fetchWithTimeout(`${API_URL}/messages`);
    if (response.ok) {
      const apiMessages = await response.json();
      if (Array.isArray(apiMessages)) {
        return apiMessages;
      }
    }
  } catch {
    // Fallback to local storage when backend is offline or unreachable
  }
  return getLocalMessages();
}

export async function deleteMessageRecord(id) {
  try {
    await fetchWithTimeout(`${API_URL}/messages/${id}`, { method: 'DELETE' });
  } catch {
    // Keep local deletion resilient
  }
  const updated = getLocalMessages().filter((m) => m.id !== id);
  saveLocalMessages(updated);
  return updated;
}

export async function clearAllMessageRecords() {
  try {
    await fetchWithTimeout(`${API_URL}/messages`, { method: 'DELETE' });
  } catch {
    // Keep local clear resilient
  }
  saveLocalMessages([]);
  return [];
}

export function buildWhatsAppUrl(phoneNumber, message) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message.trim())}`;
}
