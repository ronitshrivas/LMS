import { DEFAULT_AVATAR, fileToDataUrl, getActiveUser, loadStore, makeId, saveStore } from "../utils/demoStore";

export const getStudents = async () => {
  const store = loadStore();
  const user = getActiveUser(store);
  const managerId = user?._id ?? "mgr-1";

  const students = store.users.filter((u) => u.role === "student" && u.manager === managerId);
  return { message: "Get students success", data: students };
};

export const getDetailStudent = async (id) => {
  const store = loadStore();
  const student = store.users.find((u) => u._id === id);
  return { message: "Get detail student success", data: student };
};

export const createStudents = async (formData) => {
  const store = loadStore();
  const user = getActiveUser(store);
  const managerId = user?._id ?? "mgr-1";

  const name = formData.get("name");
  const email = formData.get("email")?.trim().toLowerCase();
  const password = formData.get("password");
  const file = formData.get("avatar");

  const exists = store.users.some((u) => u.email.toLowerCase() === email);
  if (exists) {
    const err = new Error("Email is already registered");
    err.response = { status: 409, data: { message: "Email is already registered" } };
    throw err;
  }

  const photo_url = await fileToDataUrl(file, DEFAULT_AVATAR);

  const newStudent = {
    _id: makeId("std"),
    name,
    email,
    password,
    role: "student",
    manager: managerId,
    photo_url,
    courses: [],
    completedContents: [],
    xp: 0,
    streak: 0,
    lastActiveDate: null
  };

  store.users.unshift(newStudent);
  saveStore(store);
  return { message: "Create student success", data: newStudent };
};

export const updateStudents = async (formData, id) => {
  const store = loadStore();
  const idx = store.users.findIndex((u) => u._id === id);
  if (idx === -1) throw new Error("Student not found");

  const existing = store.users[idx];
  const file = formData.get("avatar");
  const photo_url = file ? await fileToDataUrl(file, existing.photo_url) : existing.photo_url;

  store.users[idx] = {
    ...existing,
    name: formData.get("name") || existing.name,
    email: formData.get("email")?.trim().toLowerCase() || existing.email,
    photo_url
  };
  saveStore(store);
  return { message: "Update student success", data: store.users[idx] };
};

export const deleteStudent = async (id) => {
  const store = loadStore();
  store.users = store.users.filter((u) => u._id !== id);
  store.courses = store.courses.map((c) => ({
    ...c,
    students: (c.students ?? []).filter((sid) => sid !== id)
  }));
  saveStore(store);
  return { message: "Delete student success" };
};

export const getCoursesStudents = async () => {
  const store = loadStore();
  const user = getActiveUser(store);
  if (!user) return { message: "No user", data: [], meta: { xp: 0, streak: 0, completedContents: [] } };

  const completedSet = new Set(user.completedContents ?? []);

  const courses = (user.courses ?? [])
    .map((cid) => store.courses.find((c) => c._id === cid))
    .filter(Boolean)
    .map((course) => {
      const cat = store.categories.find((x) => x._id === course.categoryId);
      const lessonIds = course.details ?? [];
      const totalLessons = lessonIds.length;
      const completedLessons = lessonIds.filter((lid) => completedSet.has(lid)).length;
      const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

      return {
        ...course,
        category: cat ? { _id: cat._id, name: cat.name } : { name: "General" },
        total_lessons: totalLessons,
        completed_lessons: completedLessons,
        progress_percent: progressPercent
      };
    });

  return {
    message: "Get courses success",
    data: courses,
    meta: {
      xp: user.xp ?? 0,
      streak: user.streak ?? 0,
      lastActiveDate: user.lastActiveDate ?? null,
      completedContents: user.completedContents ?? []
    }
  };
};

export const getStudentProgress = async () => {
  const store = loadStore();
  const user = getActiveUser(store);
  return {
    message: "Get student progress success",
    data: {
      completedContents: user?.completedContents ?? [],
      xp: user?.xp ?? 0,
      streak: user?.streak ?? 0,
      lastActiveDate: user?.lastActiveDate ?? null
    }
  };
};

export const completeStudentContent = async (contentId) => {
  const store = loadStore();
  const user = getActiveUser(store);
  if (!user) throw new Error("Not authenticated");

  const completed = user.completedContents ?? [];
  const alreadyCompleted = completed.includes(contentId);
  let xpEarned = 0;

  if (!alreadyCompleted) {
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

    user.completedContents = [...completed, contentId];
    xpEarned = 25;
    user.xp = (user.xp ?? 0) + xpEarned;

    if (user.lastActiveDate !== today) {
      user.streak = user.lastActiveDate === yesterday ? (user.streak ?? 0) + 1 : 1;
      user.lastActiveDate = today;
    }

    saveStore(store);
  }

  return {
    message: alreadyCompleted ? "Lesson already completed" : "Lesson completed",
    data: {
      completedContents: user.completedContents ?? [],
      xp: user.xp ?? 0,
      streak: user.streak ?? 0,
      lastActiveDate: user.lastActiveDate ?? null,
      newlyCompleted: !alreadyCompleted,
      xpEarned
    }
  };
};
