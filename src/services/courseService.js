import { DEFAULT_THUMBNAIL, fileToDataUrl, getActiveUser, loadStore, makeId, saveStore } from "../utils/demoStore";

export const getCourses = async () => {
  const store = loadStore();
  const user = getActiveUser(store);
  const managerId = user?._id ?? "mgr-1";

  const courses = store.courses
    .filter((c) => c.manager === managerId)
    .map((c) => {
      const cat = store.categories.find((x) => x._id === c.categoryId);
      return {
        ...c,
        category: cat ? { _id: cat._id, name: cat.name } : { name: "General" },
        total_students: c.students?.length ?? 0
      };
    });

  return { message: "Get courses successfully", data: courses };
};

export const getCourseDetail = async (id) => {
  const store = loadStore();
  const course = store.courses.find((c) => c._id === id);
  if (!course) {
    throw new Error("Course not found");
  }

  const cat = store.categories.find((x) => x._id === course.categoryId);
  const details = (course.details ?? [])
    .map((cid) => store.contents.find((item) => item._id === cid))
    .filter(Boolean);

  return {
    message: "Get course detail success",
    data: {
      ...course,
      category: cat ? { _id: cat._id, name: cat.name } : { name: "General" },
      details
    }
  };
};

export const getCategories = async () => {
  const store = loadStore();
  return { message: "Get categories successfully", data: store.categories };
};

export const createCourse = async (formData) => {
  const store = loadStore();
  const user = getActiveUser(store);
  const managerId = user?._id ?? "mgr-1";

  const name = formData.get("name");
  const tagline = formData.get("tagline");
  const categoryId = formData.get("categoryId");
  const description = formData.get("description");
  const file = formData.get("thumbnail");

  const thumbnail_url = await fileToDataUrl(file, DEFAULT_THUMBNAIL);

  const newCourse = {
    _id: makeId("crs"),
    name,
    tagline,
    categoryId,
    description,
    thumbnail_url,
    manager: managerId,
    students: [],
    details: []
  };

  store.courses.unshift(newCourse);
  saveStore(store);

  return { message: "Create course success", data: newCourse };
};

export const updateCourse = async (formData, id) => {
  const store = loadStore();
  const idx = store.courses.findIndex((c) => c._id === id);
  if (idx === -1) throw new Error("Course not found");

  const existing = store.courses[idx];
  const file = formData.get("thumbnail");
  const thumbnail_url = file ? await fileToDataUrl(file, existing.thumbnail_url) : existing.thumbnail_url;

  store.courses[idx] = {
    ...existing,
    name: formData.get("name") || existing.name,
    tagline: formData.get("tagline") || existing.tagline,
    categoryId: formData.get("categoryId") || existing.categoryId,
    description: formData.get("description") || existing.description,
    thumbnail_url
  };

  saveStore(store);
  return { message: "Update course success", data: store.courses[idx] };
};

export const deleteCourse = async (id) => {
  const store = loadStore();
  store.courses = store.courses.filter((c) => c._id !== id);
  store.contents = store.contents.filter((cnt) => cnt.courseId !== id);
  store.users = store.users.map((u) =>
    u.courses ? { ...u, courses: u.courses.filter((cid) => cid !== id) } : u
  );
  saveStore(store);
  return { message: "Delete course success" };
};

export const createContent = async (data) => {
  const store = loadStore();
  const course = store.courses.find((c) => c._id === data.courseId);
  if (!course) throw new Error("Course not found");

  const newContent = {
    _id: makeId("cnt"),
    courseId: data.courseId,
    title: data.title,
    type: data.type,
    youtubeId: data.youtubeId || "",
    text: data.text || ""
  };

  store.contents.push(newContent);
  course.details = [...(course.details ?? []), newContent._id];
  saveStore(store);

  return { message: "Create content success", data: newContent };
};

export const getDetailContent = async (id) => {
  const store = loadStore();
  const content = store.contents.find((c) => c._id === id);
  return { message: "Get content success", data: content };
};

export const updateContent = async (data, id) => {
  const store = loadStore();
  const idx = store.contents.findIndex((c) => c._id === id);
  if (idx === -1) throw new Error("Content not found");

  store.contents[idx] = {
    ...store.contents[idx],
    title: data.title,
    type: data.type,
    youtubeId: data.youtubeId || "",
    text: data.text || ""
  };
  saveStore(store);
  return { message: "Update content success", data: store.contents[idx] };
};

export const deleteDetailContent = async (id) => {
  const store = loadStore();
  store.contents = store.contents.filter((c) => c._id !== id);
  store.courses = store.courses.map((course) => ({
    ...course,
    details: (course.details ?? []).filter((cid) => cid !== id)
  }));
  saveStore(store);
  return { message: "Delete content success" };
};

export const getStudentsCourse = async (id) => {
  const store = loadStore();
  const course = store.courses.find((c) => c._id === id);
  if (!course) throw new Error("Course not found");

  const students = (course.students ?? [])
    .map((sid) => store.users.find((u) => u._id === sid))
    .filter(Boolean);

  return {
    message: "Get students by course success",
    data: {
      ...course,
      students
    }
  };
};

export const addStudentsCourse = async (data, id) => {
  const store = loadStore();
  const course = store.courses.find((c) => c._id === id);
  const student = store.users.find((u) => u._id === data.studentId);
  if (!course || !student) throw new Error("Course or student not found");

  if (!course.students.includes(student._id)) {
    course.students.push(student._id);
  }
  student.courses = student.courses ?? [];
  if (!student.courses.includes(course._id)) {
    student.courses.push(course._id);
  }
  saveStore(store);
  return { message: "Add student to course success" };
};

export const deleteStudentsCourse = async (studentId, courseId) => {
  const store = loadStore();
  const course = store.courses.find((c) => c._id === courseId);
  const student = store.users.find((u) => u._id === studentId);

  if (course) {
    course.students = (course.students ?? []).filter((sid) => sid !== studentId);
  }
  if (student) {
    student.courses = (student.courses ?? []).filter((cid) => cid !== courseId);
  }
  saveStore(store);
  return { message: "Remove student from course success" };
};
