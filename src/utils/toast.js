// Global event-based Toast utility for CREAONNECT
const listeners = new Set();
let recentToasts = new Map();

export const subscribeToToasts = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const emitToast = ({ message, type = "success", title, duration = 4500 }) => {
  if (!message) return;
  const text = String(message).trim();
  if (!text) return;

  // Deduplicate identical messages fired within 1.5s
  const key = `${type}:${text}`;
  const now = Date.now();
  if (recentToasts.has(key) && now - recentToasts.get(key) < 1500) {
    return;
  }
  recentToasts.set(key, now);
  if (recentToasts.size > 30) {
    recentToasts = new Map([...recentToasts.entries()].filter(([, t]) => now - t < 3000));
  }

  const payload = {
    id: `${now}-${Math.random().toString(36).slice(2, 7)}`,
    message: text,
    type,
    title,
    duration
  };

  listeners.forEach((fn) => fn(payload));
};

export const toast = {
  success: (message, title = "Success") => emitToast({ message, type: "success", title }),
  error: (message, title = "Validation Notice") => emitToast({ message, type: "error", title, duration: 5500 }),
  warning: (message, title = "Warning") => emitToast({ message, type: "warning", title, duration: 5000 }),
  info: (message, title = "Notice") => emitToast({ message, type: "info", title })
};

export default toast;
