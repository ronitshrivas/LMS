import React, { useState } from "react";
import PropTypes from "prop-types";
import { Link, useRevalidator } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { deleteDetailContent } from "../../../services/courseService";
import ConfirmModal from "../../../components/common/confirmModal";
import ErrorToast from "../../../components/common/ErrorToast";
import { useConfirmModal } from "../../../components/common/UseConfirmModal";
import { EditIcon, FileTextIcon, PlayCircleIcon, TrashIcon } from "../../../components/icons/Icons";

export default function ContentItem({ id, index, type, title, courseId }) {
  const revalidator = useRevalidator();
  const confirmModal = useConfirmModal();
  const [error, setError] = useState(null);

  const { isPending, mutateAsync } = useMutation({
    mutationFn: () => deleteDetailContent(id),
    onSuccess: () => {
      revalidator.revalidate();
    },
    onError: (err) => {
      setError(err?.response?.data?.message || err.message || "Failed to delete lesson");
    }
  });

  const handleDeleteClick = () => {
    setError(null);
    confirmModal.open(async () => {
      try {
        await mutateAsync();
      } catch (err) {
        console.error(err);
      }
    });
  };

  const handleCloseModal = () => {
    if (!isPending) {
      confirmModal.close();
    }
  };

  const isVideo = type === "video";

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl bg-[#FAF8F5] border-2 border-[#E6DFD5]">
        <div className="flex items-center gap-3.5 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-full bg-[#2D9F5D] border-2 border-[#1F7342] text-white font-display font-black text-sm flex items-center justify-center shrink-0">
            {index}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-display font-extrabold text-base text-[#2B2620] line-clamp-1" title={title}>
              {title}
            </h3>
            <span
              className={`inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full text-xs font-display font-bold ${
                isVideo ? "bg-[#E6F5F7] text-[#0D7A8A]" : "bg-[#E8F7EE] text-[#1F7342]"
              }`}>
              {isVideo ? <PlayCircleIcon className="w-3.5 h-3.5" /> : <FileTextIcon className="w-3.5 h-3.5" />}
              {isVideo ? "Video Lesson" : "Reading Lesson"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to={`/manager/courses/${courseId}/edit/${id}`}
            className="btn-secondary px-4 py-2 text-xs sm:text-sm"
            aria-label={`Edit ${title}`}>
            <EditIcon className="w-4 h-4" />
            <span>Edit</span>
          </Link>
          <button
            type="button"
            disabled={isPending}
            onClick={handleDeleteClick}
            className="p-2.5 rounded-2xl border-2 border-[#E6DFD5] bg-white text-[#6E655B] hover:border-[#DC3D4B] hover:text-[#DC3D4B] hover:bg-[#FDECEC] transition-colors cursor-pointer disabled:opacity-50"
            aria-label={`Delete ${title}`}
            title="Delete lesson">
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      <ErrorToast message={error} onClose={() => setError(null)} />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={handleCloseModal}
        onConfirm={confirmModal.confirm}
        title="Delete Lesson"
        message={
          <>
            Are you sure you want to delete <span className="font-bold text-[#2B2620]">{title}</span>?
            <span className="text-[#DC3D4B] text-xs mt-1.5 block font-semibold">This action cannot be undone.</span>
          </>
        }
        confirmText="Delete Lesson"
        cancelText="Cancel"
        isLoading={isPending}
        variant="danger"
      />
    </>
  );
}

ContentItem.propTypes = {
  id: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
  type: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  courseId: PropTypes.string.isRequired
};
