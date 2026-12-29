import React from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { ArrowRightIcon, CheckCircleIcon, TagIcon } from "../../../components/icons/Icons";

export default function CardCourse({
  id = "1",
  imageUrl = "",
  category = "General",
  title = "Untitled Course",
  totalLessons = 0,
  completedLessons = 0,
  progressPercent = 0
}) {
  const isFinished = totalLessons > 0 && completedLessons >= totalLessons;
  const ctaLabel = isFinished ? "Review Course" : completedLessons > 0 ? "Continue Learning" : "Start Course";

  return (
    <article className="card-tactile overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5">
      <div>
        <div className="relative aspect-[16/10] w-full bg-[#F3EFE8] overflow-hidden border-b-2 border-[#E6DFD5]">
          <img src={imageUrl} className="w-full h-full object-cover" alt={`${title} cover`} loading="lazy" />
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-[#E6DFD5] text-xs font-display font-extrabold text-[#2B2620]">
            <TagIcon className="w-3.5 h-3.5 text-[#2D9F5D]" />
            {category}
          </span>
          {isFinished && (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2D9F5D] text-white text-xs font-display font-extrabold">
              <CheckCircleIcon className="w-3.5 h-3.5" />
              Done
            </span>
          )}
        </div>

        <div className="p-5 pb-4">
          <h3 className="font-display font-extrabold text-lg leading-snug text-[#2B2620] line-clamp-2" title={title}>
            {title}
          </h3>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs font-bold text-[#6E655B] mb-1.5">
              <span>
                {completedLessons} / {totalLessons} lessons
              </span>
              <span className="text-[#2D9F5D]">{progressPercent}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#F3EFE8] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#2D9F5D] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 pt-1">
        <Link
          to={`/student/detail-course/${id}`}
          className={`${isFinished ? "btn-secondary" : "btn-primary"} w-full py-2.5 px-4 text-sm`}>
          <span>{ctaLabel}</span>
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}

CardCourse.propTypes = {
  id: PropTypes.string,
  imageUrl: PropTypes.string,
  category: PropTypes.string,
  title: PropTypes.string,
  totalLessons: PropTypes.number,
  completedLessons: PropTypes.number,
  progressPercent: PropTypes.number
};
