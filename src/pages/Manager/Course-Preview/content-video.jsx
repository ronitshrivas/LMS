import React from "react";
import PropTypes from "prop-types";
import { ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon, PlayCircleIcon } from "../../../components/icons/Icons";

export default function ContentVideo({
  content,
  handleNext,
  handlePrev,
  hasPrev = false,
  hasNext = false,
  isCompleted = false,
  isSubmitting = false
}) {
  const youtubeId = content?.youtubeId;

  return (
    <div className="flex flex-col gap-6 pb-8">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F5F7] text-[#0D7A8A] font-display font-extrabold text-xs">
          <PlayCircleIcon className="w-3.5 h-3.5" />
          Video Lesson
        </span>
      </div>

      {/* Distraction-free tactile video frame */}
      <div className="card-tactile overflow-hidden bg-[#2B2620]">
        {youtubeId ? (
          <div className="w-full aspect-video">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${youtubeId}`}
              title={content?.title || "Lesson video player"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="w-full aspect-video flex items-center justify-center bg-[#F3EFE8] text-[#6E655B] font-display font-bold">
            Video is not available for this lesson.
          </div>
        )}
      </div>

      <div className="card-tactile p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-black text-xl sm:text-2xl text-[#2B2620]">{content?.title}</h1>
          <p className="text-xs text-[#6E655B] mt-1">
            Watch the full video, then mark it complete to earn +25 XP.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!hasPrev}
            className="btn-secondary px-4 py-3 text-sm">
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={() => handleNext(content)}
            disabled={isSubmitting}
            className="btn-primary px-5 py-3 text-sm">
            <CheckCircleIcon className="w-5 h-5" />
            <span>
              {isSubmitting
                ? "Saving..."
                : isCompleted
                ? hasNext
                  ? "Next Lesson"
                  : "Completed"
                : hasNext
                ? "Complete & Continue"
                : "Mark as Completed"}
            </span>
            {hasNext && <ArrowRightIcon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}

ContentVideo.propTypes = {
  content: PropTypes.shape({
    _id: PropTypes.string,
    youtubeId: PropTypes.string,
    title: PropTypes.string
  }),
  handleNext: PropTypes.func,
  handlePrev: PropTypes.func,
  hasPrev: PropTypes.bool,
  hasNext: PropTypes.bool,
  isCompleted: PropTypes.bool,
  isSubmitting: PropTypes.bool
};
