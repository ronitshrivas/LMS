import React from "react";
import Courses from "./courses";
import Students from "./students";
import { Link, useLoaderData } from "react-router-dom";
import {
  ArrowRightIcon,
  BookOpenIcon,
  FileTextIcon,
  PlayCircleIcon,
  PlusIcon,
  UsersIcon
} from "../../../components/icons/Icons";

export default function ManagerHome() {
  const overview = useLoaderData();
  const completionRate = Math.min(100, Math.max(0, overview?.completionRate ?? 0));
  const strokeDashoffset = 100 - completionRate;

  const stats = [
    {
      label: "Students",
      value: overview?.totalStudents ?? 0,
      icon: UsersIcon,
      chipClass: "bg-[#E8F7EE] text-[#2D9F5D]"
    },
    {
      label: "Courses",
      value: overview?.totalCourse ?? 0,
      icon: BookOpenIcon,
      chipClass: "bg-[#FEF3C7] text-[#D97706]"
    },
    {
      label: "Video Lessons",
      value: overview?.totalVideos ?? 0,
      icon: PlayCircleIcon,
      chipClass: "bg-[#E6F5F7] text-[#0D7A8A]"
    },
    {
      label: "Reading Lessons",
      value: overview?.totalText ?? 0,
      icon: FileTextIcon,
      chipClass: "bg-[#F3EFE8] text-[#6E655B]"
    }
  ];

  return (
    <div className="flex flex-col gap-7">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-[#2B2620]">Workspace Overview</h1>
          <p className="text-sm text-[#6E655B] mt-1">
            Track your courses, lessons, and student progress at a glance.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/manager/students/create" className="btn-secondary px-4 py-2.5 text-sm whitespace-nowrap">
            <PlusIcon className="w-4 h-4" />
            <span>Add Student</span>
          </Link>
          <Link to="/manager/courses/create" className="btn-primary px-5 py-2.5 text-sm whitespace-nowrap">
            <PlusIcon className="w-4 h-4" />
            <span>Add Course</span>
          </Link>
        </div>
      </header>

      {/* Stat Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4" aria-label="Workspace statistics">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="card-tactile p-5 flex items-center gap-3.5">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${stat.chipClass}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#6E655B] truncate">{stat.label}</p>
                <p className="font-display font-black text-2xl text-[#2B2620] mt-0.5">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Completion Ring + Latest Students */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 card-tactile p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display font-extrabold text-xl text-[#2B2620]">Course Completion</h2>
            <p className="text-xs text-[#6E655B] mt-1">Average lesson completion across enrolled students</p>
          </div>

          <div className="flex flex-col items-center justify-center my-6">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#F3EFE8" strokeWidth="3.5" />
                <circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="#2D9F5D"
                  strokeWidth="3.5"
                  strokeDasharray="100"
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display font-black text-3xl text-[#2B2620]">{completionRate}%</span>
                <span className="text-[11px] font-bold text-[#6E655B]">Completed</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t-2 border-[#F3EFE8] text-xs">
            <span className="font-semibold text-[#6E655B]">Remaining: {100 - completionRate}%</span>
            <Link
              to="/manager/courses"
              className="inline-flex items-center gap-1 font-display font-extrabold text-[#2D9F5D] hover:underline">
              <span>View all courses</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Students />
        </div>
      </section>

      <Courses />
    </div>
  );
}
