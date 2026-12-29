import React from "react";
import { Link, useLoaderData } from "react-router-dom";
import { ArrowRightIcon, BookOpenIcon, SproutBuddy, StarIcon } from "../../../components/icons/Icons";

export default function Students() {
  const overview = useLoaderData();
  const students = overview?.students?.slice(0, 4) ?? [];

  return (
    <section id="LatestStudents" className="card-tactile p-6 h-full flex flex-col justify-between gap-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-extrabold text-xl text-[#2B2620]">Latest Students</h2>
          <p className="text-xs text-[#6E655B] mt-0.5">Active learners in your workspace</p>
        </div>
        <Link
          to="/manager/students"
          className="inline-flex items-center gap-1 font-display font-extrabold text-xs sm:text-sm text-[#2D9F5D] hover:underline shrink-0">
          <span>View all</span>
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
      </div>

      {students.length === 0 ? (
        <div className="py-8 text-center flex flex-col items-center my-auto">
          <SproutBuddy mood="empty" className="w-16 h-16 mb-2" />
          <p className="font-display font-bold text-base text-[#2B2620]">No students enrolled yet</p>
          <p className="text-xs text-[#6E655B] mt-1">Add your first student so they can start learning.</p>
          <Link to="/manager/students/create" className="btn-secondary px-4 py-2 text-xs mt-4">
            Add Student
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 my-auto">
          {students.map((student) => (
            <div
              key={student._id}
              className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-[#E6DFD5] flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl overflow-hidden bg-[#E8F7EE] border border-[#E6DFD5] shrink-0">
                <img src={student.photo_url} className="w-full h-full object-cover" alt={student.name} loading="lazy" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display font-extrabold text-sm text-[#2B2620] truncate">{student.name}</p>
                <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-[#6E655B]">
                  <span className="inline-flex items-center gap-1">
                    <BookOpenIcon className="w-3.5 h-3.5 text-[#2D9F5D]" />
                    {student.courses?.length ?? 0} courses
                  </span>
                  {typeof student.xp === "number" && student.xp > 0 && (
                    <span className="inline-flex items-center gap-0.5 text-[#D97706] font-bold">
                      <StarIcon className="w-3 h-3" />
                      {student.xp} XP
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
