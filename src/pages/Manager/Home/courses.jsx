import React from "react";
import { Link, useLoaderData } from "react-router-dom";
import { ArrowRightIcon, SproutBuddy, TagIcon, UsersIcon } from "../../../components/icons/Icons";

export default function Courses() {
  const overview = useLoaderData();
  const courses = overview?.courses?.slice(0, 6) ?? [];

  return (
    <section id="LatestCourse" className="card-tactile p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-extrabold text-xl text-[#2B2620]">Latest Courses</h2>
          <p className="text-xs text-[#6E655B] mt-0.5">Quick access to your recently updated courses</p>
        </div>
        <Link
          to="/manager/courses"
          className="inline-flex items-center gap-1 font-display font-extrabold text-xs sm:text-sm text-[#2D9F5D] hover:underline shrink-0">
          <span>Manage all</span>
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
      </div>

      {courses.length === 0 ? (
        <div className="py-8 text-center flex flex-col items-center">
          <SproutBuddy mood="empty" className="w-16 h-16 mb-2" />
          <p className="font-display font-bold text-base text-[#2B2620]">No courses yet</p>
          <p className="text-xs text-[#6E655B] mt-1">Create your first course to start adding video and reading lessons.</p>
          <Link to="/manager/courses/create" className="btn-primary px-5 py-2.5 text-xs mt-4">
            Create Course
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((item) => (
            <Link
              key={item._id}
              to={`/manager/courses/${item._id}`}
              className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#FAF8F5] border-2 border-[#E6DFD5] hover:border-[#2D9F5D] transition-colors">
              <div className="w-16 h-16 rounded-xl bg-[#F3EFE8] overflow-hidden shrink-0 border border-[#E6DFD5]">
                <img src={item.thumbnail_url} className="w-full h-full object-cover" alt={item.name} loading="lazy" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display font-extrabold text-sm text-[#2B2620] line-clamp-1">{item.name}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs text-[#6E655B]">
                  <span className="inline-flex items-center gap-1">
                    <TagIcon className="w-3.5 h-3.5 text-[#2D9F5D]" />
                    {item.category?.name ?? "General"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <UsersIcon className="w-3.5 h-3.5 text-[#9A9084]" />
                    {item.total_students ?? 0}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
