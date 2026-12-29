import React, { useMemo, useState } from "react";
import CardCourse from "./card";
import { Link, useLoaderData } from "react-router-dom";
import { PlusIcon, SearchIcon, SproutBuddy } from "../../../components/icons/Icons";

export default function ManageCoursePage() {
  const coursesResponse = useLoaderData();
  const courseList = coursesResponse?.data ?? [];

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = new Set(courseList.map((c) => c.category?.name).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [courseList]);

  const filtered = useMemo(() => {
    return courseList.filter((item) => {
      const matchesCat = selectedCategory === "All" || item.category?.name === selectedCategory;
      const matchesQuery =
        !query.trim() ||
        item.name?.toLowerCase().includes(query.toLowerCase()) ||
        item.category?.name?.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [courseList, query, selectedCategory]);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-[#2B2620]">Manage Courses</h1>
          <p className="text-sm text-[#6E655B] mt-1">Create, organize, and preview your learning paths.</p>
        </div>
        <Link to="/manager/courses/create" className="btn-primary px-5 py-3 text-sm whitespace-nowrap w-fit">
          <PlusIcon className="w-4 h-4" />
          <span>Add Course</span>
        </Link>
      </header>

      {/* Live Search + Category Chips */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full font-display font-extrabold text-xs border-2 transition-colors cursor-pointer ${
                  active
                    ? "bg-[#2D9F5D] border-[#1F7342] text-white"
                    : "bg-white border-[#E6DFD5] text-[#6E655B] hover:border-[#D5CCC0]"
                }`}>
                {cat}
              </button>
            );
          })}
        </div>

        <div className="input-tactile flex items-center gap-2.5 px-4 py-2.5 w-full sm:w-72">
          <SearchIcon className="w-4 h-4 text-[#9A9084] shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses..."
            aria-label="Search courses"
            className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
          />
        </div>
      </div>

      {/* Course List */}
      <section id="CourseList" className="flex flex-col gap-4">
        {filtered.length === 0 ? (
          <div className="card-tactile p-10 text-center flex flex-col items-center">
            <SproutBuddy mood="empty" className="w-20 h-20 mb-3" />
            <h2 className="font-display font-extrabold text-xl text-[#2B2620]">
              {courseList.length === 0 ? "No courses created yet" : "No courses match your search"}
            </h2>
            <p className="text-sm text-[#6E655B] mt-1.5 max-w-md">
              {courseList.length === 0
                ? "Start by adding your first course, then populate it with video and reading lessons."
                : "Try a different keyword or reset your category filter."}
            </p>
            {courseList.length === 0 ? (
              <Link to="/manager/courses/create" className="btn-primary px-6 py-3 text-sm mt-5">
                Create First Course
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                }}
                className="btn-secondary px-5 py-2.5 text-sm mt-5">
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          filtered.map((item) => (
            <CardCourse
              key={item._id}
              category={item.category?.name ?? "General"}
              id={item._id}
              imageUrl={item.thumbnail_url}
              name={item.name}
              totalStudents={item.total_students ?? 0}
            />
          ))
        )}
      </section>
    </div>
  );
}
