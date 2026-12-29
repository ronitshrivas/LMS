import React from "react";
import { Link, useLoaderData, useParams } from "react-router-dom";
import StudentItem from "./student-item";
import { ArrowLeftIcon, PlusIcon, SproutBuddy } from "../../../components/icons/Icons";

export default function StudentsCourseList() {
  const { id } = useParams();
  const course = useLoaderData();
  const enrolled = course?.students ?? [];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link
          to="/manager/courses"
          className="inline-flex items-center gap-2 font-display font-extrabold text-sm text-[#6E655B] hover:text-[#2D9F5D] mb-3">
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Courses</span>
        </Link>

        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-black text-2xl sm:text-3xl text-[#2B2620]">
              Enrolled Students
            </h1>
            <p className="text-sm text-[#6E655B] mt-1">
              {course?.name ? `Learners currently enrolled in "${course.name}"` : "Manage course enrollment."}
            </p>
          </div>
          <Link to={`/manager/courses/students/${id}/add`} className="btn-primary px-5 py-3 text-sm w-fit">
            <PlusIcon className="w-4 h-4" />
            <span>Enroll Student</span>
          </Link>
        </header>
      </div>

      <section className="flex flex-col gap-3.5">
        {enrolled.length === 0 ? (
          <div className="card-tactile p-10 text-center flex flex-col items-center">
            <SproutBuddy mood="empty" className="w-20 h-20 mb-3" />
            <h2 className="font-display font-extrabold text-xl text-[#2B2620]">No students enrolled yet</h2>
            <p className="text-sm text-[#6E655B] mt-1.5 max-w-md">
              Enroll one of your registered students so this course appears on their dashboard.
            </p>
            <Link to={`/manager/courses/students/${id}/add`} className="btn-primary px-6 py-3 text-sm mt-5">
              Enroll First Student
            </Link>
          </div>
        ) : (
          enrolled.map((item) => (
            <StudentItem key={item._id} id={item._id} name={item.name} imageUrl={item.photo_url ?? null} />
          ))
        )}
      </section>
    </div>
  );
}
