import React, { useMemo, useState } from "react";
import PropTypes from "prop-types";
import { ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon, ClockIcon, FileTextIcon } from "../../../components/icons/Icons";

const FONT_SIZES = [
  { key: "sm", label: "A-", proseClass: "prose-sm" },
  { key: "md", label: "A", proseClass: "prose-base" },
  { key: "lg", label: "A+", proseClass: "prose-lg" }
];

const PAPER_THEMES = [
  { key: "warm", label: "Warm Paper", bgClass: "bg-white border-[#E6DFD5]" },
  { key: "sepia", label: "Soft Sepia", bgClass: "bg-[#F6EEDC] border-[#E5D7BC]" },
  { key: "sand", label: "Cozy Sand", bgClass: "bg-[#F3EFE8] border-[#DFD7CB]" }
];

export default function ContentText({
  content,
  handleNext,
  handlePrev,
  hasPrev = false,
  hasNext = false,
  isCompleted = false,
  isSubmitting = false
}) {
  const [fontSize, setFontSize] = useState("md");
  const [paperTheme, setPaperTheme] = useState("warm");

  const readMinutes = useMemo(() => {
    const plain = (content?.text ?? "").replace(/<[^>]+>/g, " ").trim();
    const words = plain ? plain.split(/\s+/).length : 0;
    return Math.max(1, Math.ceil(words / 180));
  }, [content?.text]);

  const activeFont = FONT_SIZES.find((f) => f.key === fontSize) || FONT_SIZES[1];
  const activePaper = PAPER_THEMES.find((t) => t.key === paperTheme) || PAPER_THEMES[0];

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Lesson Header + Reading Comfort Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F7EE] text-[#1F7342] font-display font-extrabold text-xs">
            <FileTextIcon className="w-3.5 h-3.5" />
            Reading Lesson
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3EFE8] text-[#6E655B] font-display font-bold text-xs">
            <ClockIcon className="w-3.5 h-3.5" />
            ~{readMinutes} min read
          </span>
        </div>

        {/* Reading Comfort Controls */}
        <div className="flex flex-wrap items-center gap-2" aria-label="Reading comfort settings">
          <div className="inline-flex items-center p-1 rounded-xl bg-white border-2 border-[#E6DFD5]">
            {FONT_SIZES.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setFontSize(item.key)}
                className={`px-2.5 py-1 rounded-lg font-display font-extrabold text-xs transition-colors cursor-pointer ${
                  fontSize === item.key ? "bg-[#E8F7EE] text-[#1F7342]" : "text-[#6E655B] hover:text-[#2B2620]"
                }`}
                aria-label={`Set text size ${item.label}`}>
                {item.label}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center p-1 rounded-xl bg-white border-2 border-[#E6DFD5]">
            {PAPER_THEMES.map((theme) => (
              <button
                key={theme.key}
                type="button"
                onClick={() => setPaperTheme(theme.key)}
                className={`px-2.5 py-1 rounded-lg font-display font-bold text-xs transition-colors cursor-pointer ${
                  paperTheme === theme.key ? "bg-[#E8F7EE] text-[#1F7342]" : "text-[#6E655B] hover:text-[#2B2620]"
                }`}>
                {theme.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cozy Reading Sheet */}
      <div className={`rounded-3xl border-2 border-b-4 p-6 sm:p-10 transition-colors ${activePaper.bgClass}`}>
        <h1 className="font-display font-black text-2xl sm:text-3xl leading-tight text-[#2B2620] mb-6">
          {content?.title}
        </h1>
        <article
          id="Content-wrapper"
          className={`prose ${activeFont.proseClass} max-w-none text-[#2B2620] prose-headings:font-display prose-headings:text-[#2B2620] prose-a:text-[#2D9F5D] leading-relaxed ck-content`}
          dangerouslySetInnerHTML={{ __html: content?.text || "<p>No content available yet.</p>" }}
        />
      </div>

      {/* Tactile Bottom Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={handlePrev}
          disabled={!hasPrev}
          className="btn-secondary px-5 py-3 text-sm">
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <button
          type="button"
          onClick={() => handleNext(content)}
          disabled={isSubmitting}
          className="btn-primary px-6 py-3 text-sm sm:text-base">
          <CheckCircleIcon className="w-5 h-5" />
          <span>
            {isSubmitting
              ? "Saving..."
              : isCompleted
              ? hasNext
                ? "Completed — Next Lesson"
                : "Lesson Completed"
              : hasNext
              ? "Complete & Continue"
              : "Mark as Completed"}
          </span>
          {hasNext && <ArrowRightIcon className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

ContentText.propTypes = {
  content: PropTypes.object,
  handleNext: PropTypes.func,
  handlePrev: PropTypes.func,
  hasPrev: PropTypes.bool,
  hasNext: PropTypes.bool,
  isCompleted: PropTypes.bool,
  isSubmitting: PropTypes.bool
};
