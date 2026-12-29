import React from "react";
import TableContent from "./table-content";
import { Link, useLoaderData, useParams } from "react-router-dom";
import {
  ArrowLeftIcon,
  BookOpenIcon,
  EditIcon,
  PlayCircleIcon,
  TagIcon,
  TrophyIcon,
  UsersIcon
} from "../../../components/icons/Icons";

export default function ManageCourseDetailPage() {
  const { id } = useParams();
  const course = useLoaderData();

  return (
    <div className="flex flex-col gap-7">
      <div>
        <Link
          to="/manager/courses"
          className="inline-flex items-center gap-2 font-display font-extrabold text-sm text-[#6E655B] hover:text-[#2D9F5D] transition-colors mb-3">
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Courses</span>
        </Link>

        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-black text-2xl sm:text-3xl text-[#2B2620]">{course?.name}</h1>
            {course?.tagline && <p className="text-sm text-[#6E655B] mt-1">{course.tagline}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to={`/manager/courses/edit/${id}`} className="btn-secondary px-4 py-2.5 text-sm">
              <EditIcon className="w-4 h-4" />
              <span>Edit Course</span>
            </Link>
            <Link to={`/manager/courses/${id}/preview`} className="btn-primary px-5 py-2.5 text-sm">
              <PlayCircleIcon className="w-4 h-4" />
              <span>Preview Path</span>
            </Link>
          </div>
        </header>
      </div>

      {/* Course Overview Card */}
      <section className="grid lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 rounded-3xl border-2 border-[#E6DFD5] bg-[#F3EFE8] overflow-hidden min-h-[210px]">
          <img src={course?.thumbnail_url} className="w-full h-full object-cover" alt={course?.name} />
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          <div className="card-tactile p-5 flex flex-col justify-between gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E8F7EE] text-[#2D9F5D] flex items-center justify-center">
              <UsersIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#6E655B]">Enrolled</p>
              <p className="font-display font-extrabold text-lg text-[#2B2620]">
                {course?.students?.length ?? 0} Students
              </p>
            </div>
          </div>

          <div className="card-tactile p-5 flex flex-col justify-between gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center">
              <TagIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#6E655B]">Category</p>
              <p className="font-display font-extrabold text-lg text-[#2B2620] truncate">
                {course?.category?.name ?? "General"}
              </p>
            </div>
          </div>

          <div className="card-tactile p-5 flex flex-col justify-between gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E6F5F7] text-[#0D7A8A] flex items-center justify-center">
              <BookOpenIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#6E655B]">Lessons</p>
              <p className="font-display font-extrabold text-lg text-[#2B2620]">
                {course?.details?.length ?? 0} Chapters
              </p>
            </div>
          </div>

          <div className="card-tactile p-5 flex flex-col justify-between gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F3EFE8] text-[#2D9F5D] flex items-center justify-center">
              <TrophyIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#6E655B]">Course XP</p>
              <p className="font-display font-extrabold text-lg text-[#2B2620]">
                {(course?.details?.length ?? 0) * 25} XP Total
              </p>
            </div>
          </div>
        </div>
      </section>

      <TableContent details={course?.details ?? []} courseId={course?._id} />
    </div>
  );
}
