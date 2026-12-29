import React, { useMemo, useState } from "react";
import CardCourse from "./CardCourse";
import { useLoaderData } from "react-router-dom";
import { FlameIcon, SearchIcon, SproutBuddy, StarIcon, TrophyIcon } from "../../../components/icons/Icons";

const DAILY_XP_GOAL = 50;

export default function StudentPage() {
  const loaderData = useLoaderData();
  const courses = Array.isArray(loaderData) ? loaderData : loaderData?.courses ?? [];
  const meta = Array.isArray(loaderData) ? { xp: 0, streak: 0 } : loaderData?.meta ?? { xp: 0, streak: 0 };

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = new Set(courses.map((c) => c.category?.name).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    return courses.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category?.name === selectedCategory;
      const matchesQuery =
        !query.trim() ||
        item.name?.toLowerCase().includes(query.toLowerCase()) ||
        item.category?.name?.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [courses, query, selectedCategory]);

  const xpProgress = Math.min(100, Math.round(((meta.xp % DAILY_XP_GOAL) / DAILY_XP_GOAL) * 100));
  const currentLevel = Math.floor((meta.xp ?? 0) / 100) + 1;

  return (
    <div className="flex flex-col gap-7">
      {/* Warm Gamified Welcome & Daily Momentum Banner */}
      <section className="card-tactile p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <SproutBuddy mood={meta.streak > 0 ? "celebrate" : "happy"} className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#E8F7EE] text-[#1F7342] font-display font-extrabold text-xs uppercase tracking-wide mb-1.5">
              Level {currentLevel} Learner
            </span>
            <h1 className="font-display font-black text-2xl sm:text-3xl text-[#2B2620]">
              Ready for your next lesson?
            </h1>
            <p className="text-sm text-[#6E655B] mt-1">
              Complete any lesson to earn <span className="font-bold text-[#2D9F5D]">+25 XP</span> and grow your daily
              streak.
            </p>
          </div>
        </div>

        {/* Streak & XP Pills */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#FEF3C7] border-2 border-[#FDE68A]">
            <FlameIcon className="w-6 h-6 text-[#D97706]" />
            <div>
              <p className="font-display font-black text-lg leading-none text-[#B45309]">{meta.streak ?? 0}</p>
              <p className="text-[11px] font-bold text-[#B45309]/80 mt-0.5">Day Streak</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#E8F7EE] border-2 border-[#B8E6CA]">
            <StarIcon className="w-6 h-6 text-[#2D9F5D]" />
            <div>
              <p className="font-display font-black text-lg leading-none text-[#1F7342]">{meta.xp ?? 0} XP</p>
              <p className="text-[11px] font-bold text-[#1F7342]/80 mt-0.5">Total Earned</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#FAF8F5] border-2 border-[#E6DFD5] min-w-[140px]">
            <TrophyIcon className="w-5 h-5 text-[#2D9F5D] shrink-0" />
            <div className="w-full">
              <div className="flex justify-between text-[11px] font-bold text-[#6E655B] mb-1">
                <span>Next Milestone</span>
                <span>{xpProgress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#E6DFD5] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#2D9F5D] transition-all duration-300"
                  style={{ width: `${xpProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Category Filter */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-display font-black text-2xl text-[#2B2620]">
            My Courses <span className="text-[#9A9084] text-lg font-bold">({filteredCourses.length})</span>
          </h2>

          <div className="input-tactile flex items-center gap-2.5 px-4 py-2.5 w-full sm:w-72">
            <SearchIcon className="w-4 h-4 text-[#9A9084] shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your courses..."
              aria-label="Search your courses"
              className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
            />
          </div>
        </div>

        {categories.length > 2 && (
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full font-display font-extrabold text-xs border-2 transition-colors cursor-pointer ${
                    active
                      ? "bg-[#2D9F5D] border-[#1F7342] text-white"
                      : "bg-white border-[#E6DFD5] text-[#6E655B] hover:border-[#D5CCC0]"
                  }`}>
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Course Grid or Warm Empty State */}
        {filteredCourses.length === 0 ? (
          <div className="card-tactile p-10 text-center flex flex-col items-center">
            <SproutBuddy mood="empty" className="w-20 h-20 mb-3" />
            <h3 className="font-display font-extrabold text-xl text-[#2B2620]">
              {courses.length === 0 ? "No courses enrolled yet" : "No matching courses found"}
            </h3>
            <p className="text-sm text-[#6E655B] mt-1.5 max-w-md">
              {courses.length === 0
                ? "Once your course manager enrolls you in a course, it will appear right here ready to start."
                : "Try clearing your search or choosing another category filter."}
            </p>
            {(query || selectedCategory !== "All") && (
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCourses.map((item) => (
              <CardCourse
                key={item._id}
                id={item._id}
                category={item.category?.name ?? "General"}
                title={item.name}
                imageUrl={item.thumbnail_url}
                totalLessons={item.total_lessons ?? 0}
                completedLessons={item.completed_lessons ?? 0}
                progressPercent={item.progress_percent ?? 0}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
