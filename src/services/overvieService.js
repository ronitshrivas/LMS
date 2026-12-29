import { getActiveUser, loadStore } from "../utils/demoStore";

export const getOverviews = async () => {
  const store = loadStore();
  const user = getActiveUser(store);
  const managerId = user?._id ?? "mgr-1";

  const courses = store.courses.filter((c) => c.manager === managerId);
  const totalCourse = courses.length;

  const courseIds = new Set(courses.map((c) => c._id));
  const managerContents = store.contents.filter((cnt) => courseIds.has(cnt.courseId));

  const totalVideos = managerContents.filter((c) => c.type === "video").length;
  const totalText = managerContents.filter((c) => c.type === "text").length;

  const students = store.users.filter((u) => u.role === "student" && u.manager === managerId);
  const totalStudents = students.length;

  const courseDetailsMap = new Map(courses.map((c) => [c._id, (c.details ?? []).length]));

  let totalPossible = 0;
  let totalCompleted = 0;
  for (const s of students) {
    const enrolledTotal = (s.courses ?? []).reduce((sum, cid) => sum + (courseDetailsMap.get(cid) ?? 0), 0);
    totalPossible += enrolledTotal;
    totalCompleted += Math.min((s.completedContents ?? []).length, enrolledTotal);
  }

  const completionRate = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0;

  const responseCourses = courses.map((c) => {
    const cat = store.categories.find((x) => x._id === c.categoryId);
    return {
      ...c,
      category: cat ? { _id: cat._id, name: cat.name } : { name: "General" },
      total_students: c.students?.length ?? 0
    };
  });

  return {
    message: "Get overview success",
    data: {
      totalCourse,
      totalStudents,
      totalVideos,
      totalText,
      completionRate,
      courses: responseCourses,
      students
    }
  };
};
