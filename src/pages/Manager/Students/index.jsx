import React, { useMemo, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import StudentItem from "./student-item";
import { PlusIcon, SearchIcon, SproutBuddy } from "../../../components/icons/Icons";

export default function ManageStudentsPage() {
  const students = useLoaderData() ?? [];
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return students;
    return students.filter((s) => s.name?.toLowerCase().includes(query.toLowerCase()));
  }, [students, query]);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-[#2B2620]">Manage Students</h1>
          <p className="text-sm text-[#6E655B] mt-1">Register learners and keep their profiles up to date.</p>
        </div>
        <Link to="/manager/students/create" className="btn-primary px-5 py-3 text-sm whitespace-nowrap w-fit">
          <PlusIcon className="w-4 h-4" />
          <span>Add Student</span>
        </Link>
      </header>

      <div className="flex justify-end">
        <div className="input-tactile flex items-center gap-2.5 px-4 py-2.5 w-full sm:w-72">
          <SearchIcon className="w-4 h-4 text-[#9A9084] shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search students..."
            aria-label="Search students"
            className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
          />
        </div>
      </div>

      <section className="flex flex-col gap-3.5">
        {filtered.length === 0 ? (
          <div className="card-tactile p-10 text-center flex flex-col items-center">
            <SproutBuddy mood="empty" className="w-20 h-20 mb-3" />
            <h2 className="font-display font-extrabold text-xl text-[#2B2620]">
              {students.length === 0 ? "No students registered yet" : "No matching students"}
            </h2>
            <p className="text-sm text-[#6E655B] mt-1.5 max-w-md">
              {students.length === 0
                ? "Create your first student account so you can enroll them in your courses."
                : "Try searching with a different name."}
            </p>
            {students.length === 0 ? (
              <Link to="/manager/students/create" className="btn-primary px-6 py-3 text-sm mt-5">
                Register First Student
              </Link>
            ) : (
              <button type="button" onClick={() => setQuery("")} className="btn-secondary px-5 py-2.5 text-sm mt-5">
                Clear Search
              </button>
            )}
          </div>
        ) : (
          filtered.map((item) => (
            <StudentItem
              key={item._id}
              id={item._id}
              imageUrl={item.photo_url}
              name={item.name}
              totalCourse={item.courses?.length ?? 0}
            />
          ))
        )}
      </section>
    </div>
  );
}
