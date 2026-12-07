import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, CheckCircle, X } from "lucide-react";

const ConfirmModal = ({
  isOpen,
  title = "Confirm Action",
  message = "Are you sure you want to proceed?",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "primary", // "primary" | "danger"
  loading = false,
  hideCancel = false,
  onConfirm,
  onCancel
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape" && !loading && onCancel) onCancel();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, loading, onCancel]);

  const isDanger = variant === "danger";

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget && !loading && onCancel) onCancel();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="w-full max-w-md bg-white dark:bg-[#171311] rounded-2xl border border-[#E2E8F0] dark:border-[#2D2825] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#F1F5F9] dark:border-[#262626]">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isDanger
                      ? "bg-rose-500/15 text-rose-500 border border-rose-500/30"
                      : "bg-[#76B900]/15 text-[#76B900] border border-[#76B900]/30"
                  }`}
                >
                  {isDanger ? <AlertCircle size={18} /> : <CheckCircle size={18} />}
                </div>
                <h3 className="text-sm font-black text-[#1E1B4B] dark:text-white leading-tight">
                  {title}
                </h3>
              </div>
              {!loading && onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="h-8 w-8 rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#221B17] flex items-center justify-center text-[#64748B] dark:text-[#94A3B8] transition-colors"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Body */}
            <div className="px-5 py-4">
              <p className="text-xs text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                {message}
              </p>
            </div>

            {/* Footer */}
            <div className="px-5 py-3.5 border-t border-[#F1F5F9] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#14100E] flex items-center justify-end gap-2.5">
              {!hideCancel && (
                <button
                  type="button"
                  disabled={loading}
                  onClick={onCancel}
                  className="px-4 h-10 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] text-xs font-bold text-[#64748B] dark:text-[#94A3B8] hover:bg-white dark:hover:bg-[#221B17] transition-colors disabled:opacity-50"
                >
                  {cancelLabel}
                </button>
              )}
              <button
                type="button"
                disabled={loading}
                onClick={onConfirm}
                className={`px-5 h-10 rounded-xl text-xs font-black shadow-sm transition-all active:scale-95 disabled:opacity-50 ${
                  isDanger
                    ? "bg-rose-600 hover:bg-rose-500 text-white"
                    : "bg-[#76B900] hover:bg-[#86c910] text-black shadow-[#76B900]/20"
                }`}
              >
                {loading ? "Processing..." : confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ConfirmModal;
