import React, { useEffect, useState } from "react";
import ContentText from "./content-text";
import ContentVideo from "./content-video";
import { Link, useLoaderData, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { completeStudentContent, getStudentProgress } from "../../../services/studentServices";
import {
  ArrowLeftIcon,
  CheckIcon,
  FileTextIcon,
  FlameIcon,
  MenuIcon,
  PlayCircleIcon,
  SproutBuddy,
  StarIcon,
  XIcon
} from "../../../components/icons/Icons";

export default function ManageCoursePreviewPage({ isAdmin = true }) {
  const course = useLoaderData();
  const { id } = useParams();

  const details = course?.details ?? [];
  const [activeContent, setActiveContent] = useState(details[0] ?? null);
  const [completedIds, setCompletedIds] = useState([]);
  const [stats, setStats] = useState({ xp: 0, streak: 0 });
  const [celebration, setCelebration] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Load real student progress when in student mode
  const progressQuery = useQuery({
    queryKey: ["student-progress"],
    queryFn: getStudentProgress,
    enabled: !isAdmin
  });

  useEffect(() => {
    if (progressQuery.data?.data) {
      const p = progressQuery.data.data;
      setCompletedIds(p.completedContents ?? []);
      setStats({ xp: p.xp ?? 0, streak: p.streak ?? 0 });
    }
  }, [progressQuery.data]);

  const completeMutation = useMutation({
    mutationFn: (contentId) => completeStudentContent(contentId),
    onSuccess: (res) => {
      if (res?.data) {
        setCompletedIds(res.data.completedContents ?? []);
        setStats({ xp: res.data.xp ?? 0, streak: res.data.streak ?? 0 });
        if (res.data.newlyCompleted) {
          setCelebration(`Lesson completed! +${res.data.xpEarned} XP earned.`);
        }
      }
    }
  });

  const currIndex = details.findIndex((val) => val._id === activeContent?._id);
  const hasPrev = currIndex > 0;
  const hasNext = currIndex >= 0 && currIndex < details.length - 1;

  const completedInCourse = details.filter((d) => completedIds.includes(d._id)).length;
  const progressPercent = details.length > 0 ? Math.round((completedInCourse / details.length) * 100) : 0;

  const handleSelectLesson = (lesson) => {
    setActiveContent(lesson);
    setCelebration(null);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrev = () => {
    if (hasPrev) {
      handleSelectLesson(details[currIndex - 1]);
    }
  };

  const handleCompleteAndNext = async (content) => {
    if (!content) return;

    if (!isAdmin) {
      try {
        await completeMutation.mutateAsync(content._id);
      } catch (err) {
        console.error(err);
      }
    } else if (!completedIds.includes(content._id)) {
      setCompletedIds((prev) => [...prev, content._id]);
    }

    if (hasNext) {
      setActiveContent(details[currIndex + 1]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (isAdmin) {
      setCelebration("Preview finished — you reached the end of this course.");
    }
  };

  const lessonList = (
    <div className="flex flex-col h-full bg-white border-r-2 border-[#E6DFD5] p-5">
      <div className="flex items-center justify-between gap-2 pb-4 border-b-2 border-[#F3EFE8]">
        <Link
          to={isAdmin ? `/manager/courses/${id}` : "/student"}
          className="inline-flex items-center gap-2 font-display font-extrabold text-sm text-[#6E655B] hover:text-[#2D9F5D] transition-colors">
          <ArrowLeftIcon className="w-4 h-4" />
          <span>{isAdmin ? "Back to Course" : "All Courses"}</span>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="lg:hidden p-1.5 rounded-xl text-[#6E655B] hover:bg-[#F3EFE8] cursor-pointer"
          aria-label="Close lessons list">
          <XIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="py-4">
        <p className="text-[11px] font-display font-extrabold uppercase tracking-wider text-[#9A9084]">
          {isAdmin ? "Course Preview" : "Learning Path"}
        </p>
        <h2 className="font-display font-black text-lg text-[#2B2620] mt-1 leading-snug">{course?.name}</h2>
        <div className="mt-3">
          <div className="flex justify-between text-xs font-bold text-[#6E655B] mb-1.5">
            <span>
              {completedInCourse} / {details.length} done
            </span>
            <span className="text-[#2D9F5D]">{progressPercent}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#F3EFE8] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#2D9F5D] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto hide-scrollbar flex flex-col gap-2.5 pr-0.5" aria-label="Course lessons">
        {details.map((item, idx) => {
          const active = activeContent?._id === item._id;
          const done = completedIds.includes(item._id);
          return (
            <button
              key={item._id}
              type="button"
              onClick={() => handleSelectLesson(item)}
              className={`flex items-center gap-3 w-full text-left p-3 rounded-2xl border-2 transition-all cursor-pointer ${
                active
                  ? "bg-[#E8F7EE] border-[#2D9F5D] border-b-4"
                  : "bg-[#FAF8F5] border-[#E6DFD5] hover:border-[#D5CCC0]"
              }`}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-display font-extrabold text-xs border-2 ${
                  done
                    ? "bg-[#2D9F5D] border-[#1F7342] text-white"
                    : active
                    ? "bg-white border-[#2D9F5D] text-[#2D9F5D]"
                    : "bg-white border-[#D5CCC0] text-[#6E655B]"
                }`}>
                {done ? <CheckIcon className="w-4 h-4" /> : idx + 1}
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className={`font-display font-bold text-sm leading-snug line-clamp-2 ${
                    active ? "text-[#1F7342]" : "text-[#2B2620]"
                  }`}>
                  {item.title}
                </p>
                <p className="text-[11px] text-[#6E655B] flex items-center gap-1 mt-0.5">
                  {item.type === "video" ? (
                    <>
                      <PlayCircleIcon className="w-3.5 h-3.5 text-[#0D7A8A]" />
                      <span>Video</span>
                    </>
                  ) : (
                    <>
                      <FileTextIcon className="w-3.5 h-3.5 text-[#2D9F5D]" />
                      <span>Reading</span>
                    </>
                  )}
                </p>
              </div>
            </button>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#FAF8F5] text-[#2B2620]">
      {/* Desktop Lesson Path Rail */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-[310px] z-30">{lessonList}</aside>

      {/* Mobile Lesson Drawer */}
      {drawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex bg-[#2B2620]/45 backdrop-blur-[2px]"
          onClick={() => setDrawerOpen(false)}>
          <aside className="w-[310px] max-w-[85vw] h-full" onClick={(e) => e.stopPropagation()}>
            {lessonList}
          </aside>
        </div>
      )}

      {/* Main Focused Study Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-[310px]">
        {/* Top Focus Progress Bar */}
        <header className="sticky top-0 z-20 bg-[#FAF8F5]/95 backdrop-blur-sm border-b-2 border-[#E6DFD5]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-white border-2 border-[#E6DFD5] text-[#2B2620] cursor-pointer"
                aria-label="Open lessons list">
                <MenuIcon className="w-5 h-5" />
              </button>
              <span className="font-display font-extrabold text-sm text-[#6E655B] whitespace-nowrap">
                Lesson {currIndex >= 0 ? currIndex + 1 : 0} of {details.length}
              </span>
            </div>

            <div className="hidden sm:block flex-1 max-w-xs h-3 rounded-full bg-[#E6DFD5] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#2D9F5D] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {!isAdmin ? (
              <div className="flex items-center gap-2 shrink-0">
                {progressQuery.isLoading ? (
                  <span className="px-3 py-1 rounded-full bg-[#F3EFE8] text-[#6E655B] font-display font-bold text-xs">
                    Loading progress...
                  </span>
                ) : progressQuery.isError ? (
                  <span className="px-3 py-1 rounded-full bg-[#FDECEC] text-[#B02A37] font-display font-bold text-xs">
                    Offline mode
                  </span>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] font-display font-extrabold text-xs">
                      <FlameIcon className="w-3.5 h-3.5 text-[#D97706]" />
                      {stats.streak}
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E8F7EE] text-[#1F7342] font-display font-extrabold text-xs">
                      <StarIcon className="w-3.5 h-3.5 text-[#2D9F5D]" />
                      {stats.xp} XP
                    </span>
                  </>
                )}
              </div>
            ) : (
              <span className="px-3 py-1 rounded-full bg-[#F3EFE8] border border-[#E6DFD5] font-display font-extrabold text-xs text-[#6E655B]">
                Preview Mode
              </span>
            )}
          </div>
        </header>

        <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {/* Celebration Toast Banner */}
          {celebration && (
            <div className="mb-6 p-4 rounded-2xl bg-[#E8F7EE] border-2 border-[#2D9F5D] flex items-center justify-between gap-4 animate-fade-up">
              <div className="flex items-center gap-3">
                <SproutBuddy mood="celebrate" className="w-12 h-12 shrink-0" />
                <div>
                  <p className="font-display font-extrabold text-sm text-[#1F7342]">Great momentum!</p>
                  <p className="text-xs text-[#2B2620]">{celebration}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCelebration(null)}
                className="p-1.5 rounded-xl text-[#1F7342] hover:bg-white/60 cursor-pointer"
                aria-label="Dismiss banner">
                <XIcon className="w-4 h-4" />
              </button>
            </div>
          )}

          {details.length === 0 ? (
            <div className="card-tactile p-10 text-center flex flex-col items-center">
              <SproutBuddy mood="empty" className="w-20 h-20 mb-3" />
              <h2 className="font-display font-extrabold text-xl text-[#2B2620]">No lessons added yet</h2>
              <p className="text-sm text-[#6E655B] mt-1.5 max-w-md">
                {isAdmin
                  ? "Add your first video or reading lesson to preview this course."
                  : "Your instructor is still preparing lessons for this course. Check back soon."}
              </p>
              <Link
                to={isAdmin ? `/manager/courses/${id}/create` : "/student"}
                className="btn-primary px-6 py-3 text-sm mt-6">
                {isAdmin ? "Add First Lesson" : "Back to My Courses"}
              </Link>
            </div>
          ) : activeContent?.type === "text" ? (
            <ContentText
              content={activeContent}
              handleNext={handleCompleteAndNext}
              handlePrev={handlePrev}
              hasPrev={hasPrev}
              hasNext={hasNext}
              isCompleted={completedIds.includes(activeContent?._id)}
              isSubmitting={completeMutation.isPending}
            />
          ) : (
            <ContentVideo
              content={activeContent}
              handleNext={handleCompleteAndNext}
              handlePrev={handlePrev}
              hasPrev={hasPrev}
              hasNext={hasNext}
              isCompleted={completedIds.includes(activeContent?._id)}
              isSubmitting={completeMutation.isPending}
            />
          )}
        </main>
      </div>
    </div>
  );
}
