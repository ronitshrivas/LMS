import React, { useState } from "react";
import { Link, useRevalidator } from "react-router-dom";
import PropTypes from "prop-types";
import { useMutation } from "@tanstack/react-query";
import { deleteStudent } from "../../../services/studentServices";
import ConfirmModal from "../../../components/common/confirmModal";
import ErrorToast from "../../../components/common/ErrorToast";
import { useConfirmModal } from "../../../components/common/UseConfirmModal";
import { BookOpenIcon, EditIcon, TrashIcon } from "../../../components/icons/Icons";

export default function StudentItem({ imageUrl = "", name = "Student", totalCourse = 0, id = "1" }) {
  const revalidator = useRevalidator();
  const confirmModal = useConfirmModal();
  const [error, setError] = useState(null);

  const { isPending, mutateAsync } = useMutation({
    mutationFn: () => deleteStudent(id),
    onError: (err) => {
      setError(err?.response?.data?.message || err.message || "Failed to delete student");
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
      <article className="card-tactile p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="w-16 h-16 rounded-2xl bg-[#E8F7EE] border-2 border-[#E6DFD5] overflow-hidden shrink-0">
            <img src={imageUrl} className="w-full h-full object-cover" alt={name} loading="lazy" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display font-extrabold text-lg text-[#2B2620] line-clamp-1">{name}</h3>
            <span className="inline-flex items-center gap-1.5 mt-1 px-3 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E6DFD5] text-xs font-semibold text-[#6E655B]">
              <BookOpenIcon className="w-3.5 h-3.5 text-[#2D9F5D]" />
              {totalCourse} {totalCourse === 1 ? "Course" : "Courses"} Joined
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link to={`/manager/students/edit/${id}`} className="btn-secondary px-4 py-2.5 text-xs sm:text-sm">
            <EditIcon className="w-4 h-4" />
            <span>Edit Profile</span>
          </Link>
          <button
            type="button"
            disabled={isPending}
            onClick={handleDeleteClick}
            className="p-2.5 rounded-2xl border-2 border-[#E6DFD5] bg-white text-[#6E655B] hover:border-[#DC3D4B] hover:text-[#DC3D4B] hover:bg-[#FDECEC] transition-colors cursor-pointer disabled:opacity-50"
            aria-label={`Delete ${name}`}
            title="Delete student">
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </article>

      <ErrorToast message={error} onClose={() => setError(null)} />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={handleCloseModal}
        onConfirm={confirmModal.confirm}
        title="Delete Student"
        message={
          <>
            Are you sure you want to delete <span className="font-bold text-[#2B2620]">{name}</span>?
            <span className="text-[#DC3D4B] text-xs mt-1.5 block font-semibold">This action cannot be undone.</span>
          </>
        }
        confirmText="Delete Student"
        cancelText="Cancel"
        isLoading={isPending}
        variant="danger"
      />
    </>
  );
}

StudentItem.propTypes = {
  imageUrl: PropTypes.string,
  name: PropTypes.string,
  totalCourse: PropTypes.number,
  id: PropTypes.string
};
