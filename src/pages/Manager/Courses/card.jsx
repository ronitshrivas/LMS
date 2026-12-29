import React, { useState } from "react";
import { Link, useRevalidator } from "react-router-dom";
import PropTypes from "prop-types";
import { useMutation } from "@tanstack/react-query";
import { deleteCourse } from "../../../services/courseService";
import ConfirmModal from "../../../components/common/confirmModal";
import ErrorToast from "../../../components/common/ErrorToast";
import { useConfirmModal } from "../../../components/common/UseConfirmModal";
import { TagIcon, TrashIcon, UsersIcon } from "../../../components/icons/Icons";

export default function CardCourse({
  id,
  imageUrl = "",
  name = "Untitled Course",
  totalStudents = 0,
  category = "Uncategorized"
}) {
  const revalidator = useRevalidator();
  const confirmModal = useConfirmModal();
  const [error, setError] = useState(null);

  const { isPending, mutateAsync } = useMutation({
    mutationFn: () => deleteCourse(id),
    onError: (err) => {
      setError(err?.response?.data?.message || err.message || "Failed to delete course");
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
      <article className="card-tactile p-4 sm:p-5 flex flex-col md:flex-row md:items-center gap-4 sm:gap-5">
        <div className="w-full md:w-36 h-40 md:h-24 rounded-2xl bg-[#F3EFE8] overflow-hidden shrink-0 border-2 border-[#E6DFD5]">
          <img src={imageUrl} className="w-full h-full object-cover" alt={`${name} thumbnail`} loading="lazy" />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#2B2620] line-clamp-1" title={name}>
            {name}
          </h3>
          <div className="flex flex-wrap items-center gap-3 mt-2 text-xs sm:text-sm text-[#6E655B]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E6DFD5] font-semibold">
              <UsersIcon className="w-4 h-4 text-[#2D9F5D]" />
              {totalStudents} Students
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E6DFD5] font-semibold">
              <TagIcon className="w-4 h-4 text-[#D97706]" />
              {category}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to={`/manager/courses/students/${id}`}
            className="btn-secondary px-4 py-2.5 text-xs sm:text-sm"
            aria-label={`Manage students for ${name}`}>
            Students
          </Link>
          <Link
            to={`/manager/courses/${id}`}
            className="btn-primary px-4 py-2.5 text-xs sm:text-sm"
            aria-label={`Manage ${name}`}>
            Manage
          </Link>
          <button
            type="button"
            disabled={isPending}
            onClick={handleDeleteClick}
            className="p-2.5 rounded-2xl border-2 border-[#E6DFD5] text-[#6E655B] hover:border-[#DC3D4B] hover:text-[#DC3D4B] hover:bg-[#FDECEC] transition-colors cursor-pointer disabled:opacity-50"
            aria-label={`Delete ${name}`}
            title="Delete course">
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </article>

      <ErrorToast message={error} onClose={() => setError(null)} />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={handleCloseModal}
        onConfirm={confirmModal.confirm}
        title="Delete Course"
        message={
          <>
            Are you sure you want to delete <span className="font-bold text-[#2B2620]">{name}</span>?
            <span className="text-[#DC3D4B] text-xs mt-1.5 block font-semibold">This action cannot be undone.</span>
          </>
        }
        confirmText="Delete Course"
        cancelText="Cancel"
        isLoading={isPending}
        variant="danger"
      />
    </>
  );
}

CardCourse.propTypes = {
  id: PropTypes.string.isRequired,
  imageUrl: PropTypes.string,
  name: PropTypes.string,
  totalStudents: PropTypes.number,
  category: PropTypes.string
};
