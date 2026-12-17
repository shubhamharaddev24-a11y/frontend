import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle, Info, X } from "lucide-react";
import { subscribeToToasts } from "../utils/toast";

const ToastContainer = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribeToToasts((newToast) => {
      setToasts((prev) => [...prev.slice(-3), newToast]); // keep max 4 stacked

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
      }, newToast.duration || 4500);
    });
    return unsubscribe;
  }, []);

  const dismiss = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2.5 w-[calc(100vw-2.5rem)] max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => {
          const isError = t.type === "error";
          const isWarning = t.type === "warning";

          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="pointer-events-auto relative overflow-hidden rounded-2xl border border-[#76B900]/45 bg-[#12100E]/95 text-white shadow-2xl shadow-[#76B900]/15 backdrop-blur-md"
            >
              {/* Left Green Accent Strip */}
              <div
                className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                  isError ? "bg-rose-500" : isWarning ? "bg-amber-400" : "bg-[#76B900]"
                }`}
              />

              <div className="flex items-start gap-3 p-3.5 pl-4">
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                    isError
                      ? "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                      : isWarning
                        ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                        : "bg-[#76B900]/20 text-[#76B900] border border-[#76B900]/40"
                  }`}
                >
                  {isError || isWarning ? (
                    <AlertCircle size={16} />
                  ) : t.type === "info" ? (
                    <Info size={16} />
                  ) : (
                    <CheckCircle size={16} />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-black uppercase tracking-wider text-[#76B900]">
                    {t.title || (isError ? "Validation Notice" : "CREAONNECT")}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-neutral-100 leading-snug break-words">
                    {t.message}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => dismiss(t.id)}
                  className="h-6 w-6 shrink-0 rounded-lg text-neutral-400 hover:bg-white/10 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Close notification"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Animated Green Bottom Progress Bar */}
              <motion.div
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: (t.duration || 4500) / 1000, ease: "linear" }}
                className={`h-0.5 ${
                  isError ? "bg-rose-500" : isWarning ? "bg-amber-400" : "bg-[#76B900]"
                }`}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
