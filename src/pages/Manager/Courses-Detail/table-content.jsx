import React from "react";
import ContentItem from "./content-item";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { PlusIcon, SproutBuddy } from "../../../components/icons/Icons";

export default function TableContent({ details, courseId }) {
  return (
    <section id="CourseList" className="card-tactile p-6 flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-[#F3EFE8]">
        <div>
          <h2 className="font-display font-extrabold text-xl text-[#2B2620]">Course Lessons</h2>
          <p className="text-xs text-[#6E655B] mt-0.5">Each lesson awards +25 XP when completed by a student</p>
        </div>
        <Link to={`/manager/courses/${courseId}/create`} className="btn-primary px-5 py-2.5 text-sm w-fit">
          <PlusIcon className="w-4 h-4" />
          <span>Add Lesson</span>
        </Link>
      </div>

      {!details || details.length === 0 ? (
        <div className="py-8 text-center flex flex-col items-center">
          <SproutBuddy mood="empty" className="w-16 h-16 mb-2" />
          <p className="font-display font-bold text-base text-[#2B2620]">No lessons yet</p>
          <p className="text-xs text-[#6E655B] mt-1">Add a video or reading chapter to build this course path.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {details.map((content, i) => (
            <ContentItem
              key={content._id}
              type={content.type}
              title={content.title}
              id={content._id}
              index={i + 1}
              courseId={courseId}
            />
          ))}
        </div>
      )}
    </section>
  );
}

TableContent.propTypes = {
  details: PropTypes.array,
  courseId: PropTypes.string
};
