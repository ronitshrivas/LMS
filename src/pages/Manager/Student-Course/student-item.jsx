import React, { useState } from "react";
import { useParams, useRevalidator } from "react-router-dom";
import PropTypes from "prop-types";
import { useMutation } from "@tanstack/react-query";
import ConfirmModal from "../../../components/common/confirmModal";
import ErrorToast from "../../../components/common/ErrorToast";
import { useConfirmModal } from "../../../components/common/UseConfirmModal";
import { deleteStudentsCourse } from "../../../services/courseService";
import { TrashIcon } from "../../../components/icons/Icons";

export default function StudentItem({ imageUrl, name, id }) {
  const revalidator = useRevalidator();
  const confirmModal = useConfirmModal();
  const params = useParams();
  const [error, setError] = useState(null);
  const [imgFailed, setImgFailed] = useState(false);

  const initial = name?.charAt(0)?.toUpperCase() ?? "U";

  const { isPending, mutateAsync } = useMutation({
    mutationFn: () => deleteStudentsCourse(id, params.id),
    onError: (err) => {
      setError(err?.response?.data?.message || err.message || "Failed to remove student from course");
    },
    onSuccess: () => {
      revalidator.revalidate();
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

  return (
    <>
      <article className="card-tactile p-4 sm:p-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-14 h-14 rounded-2xl overflow-hidden bg-[#E8F7EE] border-2 border-[#E6DFD5] shrink-0 flex items-center justify-center">
            {imageUrl && !imgFailed ? (
              <img
                src={imageUrl}
                className="w-full h-full object-cover"
                alt={name}
                onError={() => setImgFailed(true)}
              />
            ) : (
              <span className="font-display font-black text-xl text-[#2D9F5D]">{initial}</span>
            )}
          </div>
          <h3 className="font-display font-extrabold text-lg text-[#2B2620] line-clamp-1">{name}</h3>
        </div>

        <button
          type="button"
          disabled={isPending}
          onClick={handleDeleteClick}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-[#E6DFD5] bg-white font-display font-bold text-xs sm:text-sm text-[#DC3D4B] hover:border-[#DC3D4B] hover:bg-[#FDECEC] transition-colors cursor-pointer disabled:opacity-50 shrink-0">
          <TrashIcon className="w-4 h-4" />
          <span>{isPending ? "Removing..." : "Remove"}</span>
        </button>
      </article>

      <ErrorToast message={error} onClose={() => setError(null)} />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={handleCloseModal}
        onConfirm={confirmModal.confirm}
        title="Remove Student"
        message={
          <>
            Remove <span className="font-bold text-[#2B2620]">{name}</span> from this course?
            <span className="text-[#6E655B] text-xs mt-1.5 block">You can always re-enroll them later.</span>
          </>
        }
        confirmText="Remove"
        cancelText="Cancel"
        isLoading={isPending}
        variant="danger"
      />
    </>
  );
}

StudentItem.propTypes = {
  imageUrl: PropTypes.string,
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired
};
