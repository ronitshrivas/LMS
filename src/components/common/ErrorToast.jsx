import React, { useEffect } from "react";
import PropTypes from "prop-types";
import { XIcon } from "../icons/Icons";

const ErrorToast = ({ message, onClose, duration = 5000 }) => {
  useEffect(() => {
    if (message && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [message, duration, onClose]);

  if (!message) return null;

  return (
    <div
      role="alert"
      className="fixed bottom-5 right-5 bg-[#DC3D4B] text-white border-2 border-[#B02A37] border-b-4 px-5 py-3.5 rounded-2xl shadow-md z-50 max-w-sm animate-fade-up">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="font-display font-extrabold text-sm">Something went wrong</p>
          <p className="text-xs text-white/90 mt-0.5 leading-relaxed">{message}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-white/85 hover:text-white transition-colors p-0.5"
          aria-label="Close notification">
          <XIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

ErrorToast.propTypes = {
  message: PropTypes.string,
  onClose: PropTypes.func.isRequired,
  duration: PropTypes.number
};

export default ErrorToast;
