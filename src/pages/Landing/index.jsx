import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  FileTextIcon,
  FlameIcon,
  PlayCircleIcon,
  SproutBuddy,
  StarIcon,
  UsersIcon
} from "../../components/icons/Icons";

const PREVIEW_LESSONS = [
  { id: 1, title: "Welcome & Workspace Setup", type: "video", xp: 25, status: "done" },
  { id: 2, title: "Core Concepts & Reading Guide", type: "text", xp: 25, status: "done" },
  { id: 3, title: "Hands-on Practice Session", type: "video", xp: 25, status: "current" },
  { id: 4, title: "Wrap-up & Key Takeaways", type: "text", xp: 25, status: "upcoming" }
];

export default function LandingPage() {
  const [selectedStep, setSelectedStep] = useState(3);

  const activeLesson = PREVIEW_LESSONS.find((l) => l.id === selectedStep) || PREVIEW_LESSONS[2];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#2B2620]">
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-sm border-b-2 border-[#E6DFD5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5">
          <Navbar showAnchors />
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section: Product shown immediately in default view */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 lg:pt-16 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F7EE] border border-[#B8E6CA] text-[#1F7342] font-display font-extrabold text-xs tracking-wide uppercase mb-5">
                <FlameIcon className="w-4 h-4 text-[#D97706]" />
                <span>Playful, bite-sized LMS</span>
              </div>

              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-[54px] leading-[1.12] tracking-tight text-[#2B2620]">
                Learning that feels{" "}
                <span className="text-[#2D9F5D]">cozy, clear, and rewarding.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#6E655B] leading-relaxed max-w-xl">
                Turn courses into step-by-step learning paths. Track daily streaks, earn XP as you finish lessons, and
                read in a calm interface built for real focus.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
                <Link to="/manager/sign-up" className="btn-primary px-7 py-3.5 text-base w-full sm:w-auto">
                  <span>Create Manager Account</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </Link>
                <Link to="/student/sign-in" className="btn-secondary px-6 py-3.5 text-base w-full sm:w-auto">
                  <span>Continue as Student</span>
                </Link>
              </div>
            </div>

            {/* Interactive Product Preview Card */}
            <div className="lg:col-span-6">
              <div className="card-tactile p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 pb-4 border-b-2 border-[#F3EFE8]">
                  <div className="flex items-center gap-3">
                    <SproutBuddy mood="happy" className="w-12 h-12 shrink-0" />
                    <div>
                      <p className="font-display font-extrabold text-base text-[#2B2620]">Your Learning Path</p>
                      <p className="text-xs text-[#6E655B]">Click any lesson node to preview</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] font-display font-extrabold text-xs">
                      <FlameIcon className="w-3.5 h-3.5 text-[#D97706]" />3 day streak
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E8F7EE] text-[#1F7342] font-display font-extrabold text-xs">
                      <StarIcon className="w-3.5 h-3.5 text-[#2D9F5D]" />
                      50 XP
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#6E655B] mb-1.5">
                    <span>Course progress</span>
                    <span className="text-[#2D9F5D] font-bold">2 / 4 lessons done</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-[#F3EFE8] overflow-hidden">
                    <div className="h-full w-1/2 rounded-full bg-[#2D9F5D] transition-all duration-300" />
                  </div>
                </div>

                {/* Tactile lesson stepper */}
                <div className="mt-5 flex flex-col gap-2.5">
                  {PREVIEW_LESSONS.map((lesson, idx) => {
                    const isSelected = selectedStep === lesson.id;
                    const isDone = lesson.status === "done";
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => setSelectedStep(lesson.id)}
                        className={`flex items-center gap-3.5 w-full text-left p-3 rounded-2xl border-2 transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#E8F7EE] border-[#2D9F5D]"
                            : "bg-[#FAF8F5] border-[#E6DFD5] hover:border-[#D5CCC0]"
                        }`}>
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 font-display font-extrabold text-sm border-2 ${
                            isDone
                              ? "bg-[#2D9F5D] border-[#1F7342] text-white"
                              : isSelected
                              ? "bg-white border-[#2D9F5D] text-[#2D9F5D]"
                              : "bg-white border-[#D5CCC0] text-[#6E655B]"
                          }`}>
                          {isDone ? <CheckIcon className="w-4 h-4" /> : idx + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-display font-bold text-sm text-[#2B2620] truncate">{lesson.title}</p>
                          <p className="text-xs text-[#6E655B] flex items-center gap-1.5 mt-0.5">
                            {lesson.type === "video" ? (
                              <>
                                <PlayCircleIcon className="w-3.5 h-3.5 text-[#0D7A8A]" />
                                <span>Video lesson</span>
                              </>
                            ) : (
                              <>
                                <FileTextIcon className="w-3.5 h-3.5 text-[#2D9F5D]" />
                                <span>Reading lesson</span>
                              </>
                            )}
                          </p>
                        </div>
                        <span className="text-xs font-display font-extrabold text-[#D97706] bg-[#FEF3C7] px-2.5 py-1 rounded-full shrink-0">
                          +{lesson.xp} XP
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active step micro-hint */}
                <div className="mt-4 p-3.5 rounded-2xl bg-[#F3EFE8] flex items-center justify-between gap-3">
                  <p className="text-xs text-[#6E655B]">
                    Selected: <span className="font-bold text-[#2B2620]">{activeLesson.title}</span>
                  </p>
                  <Link
                    to="/student/sign-in"
                    className="font-display font-extrabold text-xs text-[#2D9F5D] hover:underline shrink-0">
                    Open Workspace →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="border-t-2 border-[#E6DFD5] bg-white py-16 lg:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#2B2620]">
                Designed to keep learners comfortable and coming back
              </h2>
              <p className="mt-3 text-[#6E655B] text-base">
                Every detail is built for clarity and calm momentum, without cluttered menus or eye strain.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-10">
              <div className="card-tactile p-6 bg-[#FAF8F5]">
                <div className="w-12 h-12 rounded-2xl bg-[#E8F7EE] border-2 border-[#B8E6CA] flex items-center justify-center text-[#2D9F5D] mb-4">
                  <BookOpenIcon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-extrabold text-lg text-[#2B2620]">Step-by-step lesson path</h3>
                <p className="mt-2 text-sm text-[#6E655B] leading-relaxed">
                  Watch YouTube lessons or read rich text chapters in sequence with clear completion checkmarks.
                </p>
              </div>

              <div className="card-tactile p-6 bg-[#FAF8F5]">
                <div className="w-12 h-12 rounded-2xl bg-[#FEF3C7] border-2 border-[#FDE68A] flex items-center justify-center text-[#D97706] mb-4">
                  <FlameIcon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-extrabold text-lg text-[#2B2620]">Streaks & XP momentum</h3>
                <p className="mt-2 text-sm text-[#6E655B] leading-relaxed">
                  Earn +25 XP for every completed lesson and keep your daily learning streak alive across courses.
                </p>
              </div>

              <div className="card-tactile p-6 bg-[#FAF8F5]">
                <div className="w-12 h-12 rounded-2xl bg-[#E6F5F7] border-2 border-[#BFE6EC] flex items-center justify-center text-[#0D7A8A] mb-4">
                  <FileTextIcon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-extrabold text-lg text-[#2B2620]">Eye-friendly reading mode</h3>
                <p className="mt-2 text-sm text-[#6E655B] leading-relaxed">
                  Adjust text size and switch between warm paper, crisp white, or soft sepia backgrounds while studying.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Two Workspaces */}
        <section id="workspaces" className="py-16 lg:py-20 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card-tactile p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#E8F7EE] border-2 border-[#B8E6CA] flex items-center justify-center text-[#2D9F5D] mb-4">
                  <UsersIcon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-black text-2xl text-[#2B2620]">For Course Managers</h3>
                <p className="mt-2 text-sm text-[#6E655B] leading-relaxed">
                  Build structured courses with video and text lessons, enroll students, and monitor real completion
                  progress from one focused dashboard.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/manager/sign-up" className="btn-primary px-5 py-3 text-sm">
                  Create Manager Account
                </Link>
                <Link to="/manager/sign-in" className="btn-secondary px-5 py-3 text-sm">
                  Manager Sign In
                </Link>
              </div>
            </div>

            <div className="card-tactile p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#FEF3C7] border-2 border-[#FDE68A] flex items-center justify-center text-[#D97706] mb-4">
                  <PlayCircleIcon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-black text-2xl text-[#2B2620]">For Students</h3>
                <p className="mt-2 text-sm text-[#6E655B] leading-relaxed">
                  Jump straight into your enrolled courses, pick up where you left off, and celebrate every finished
                  lesson along your path.
                </p>
              </div>
              <div>
                <Link to="/student/sign-in" className="btn-secondary px-5 py-3 text-sm">
                  Student Sign In
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[#E6DFD5] bg-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#6E655B]">
          <p className="font-display font-bold text-[#2B2620]">Steam Innovation Nepal</p>
          <p>© {new Date().getFullYear()} Steam Innovation Nepal Learning Workspace. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
