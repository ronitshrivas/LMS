import React from "react";
import PropTypes from "prop-types";

const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  isLoading = false,
  variant = "danger"
}) => {
  if (!isOpen) return null;

  const confirmBtnClass = variant === "danger" ? "btn-danger" : "btn-primary";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B2620]/45 backdrop-blur-[2px] p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description">
      <div
        className="card-tactile p-7 w-full max-w-md animate-fade-up"
        onClick={(e) => e.stopPropagation()}>
        <h2 id="modal-title" className="font-display font-extrabold text-2xl text-[#2B2620] text-center">
          {title}
        </h2>

        <div id="modal-description" className="text-center text-[#6E655B] mt-2 mb-7 text-sm leading-relaxed">
          {message}
        </div>

        <div className="flex gap-3 w-full">
          <button
            type="button"
            className="btn-secondary w-full py-3 px-4 text-sm"
            onClick={onClose}
            disabled={isLoading}
            aria-label={cancelText}>
            {cancelText}
          </button>
          <button
            type="button"
            className={`${confirmBtnClass} w-full py-3 px-4 text-sm`}
            onClick={onConfirm}
            disabled={isLoading}
            aria-label={confirmText}>
            {isLoading ? "Processing..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

ConfirmModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  title: PropTypes.string,
  message: PropTypes.node.isRequired,
  confirmText: PropTypes.string,
  cancelText: PropTypes.string,
  isLoading: PropTypes.bool,
  variant: PropTypes.oneOf(["danger", "warning", "info"])
};

export default ConfirmModal;
