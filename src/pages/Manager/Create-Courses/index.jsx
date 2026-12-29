import React, { useRef, useState, useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useLoaderData, useNavigate, useParams } from "react-router-dom";
import { createCourseSchema, updateCourseSchema } from "../../../utils/zodSchema";
import { useMutation } from "@tanstack/react-query";
import { createCourse, updateCourse } from "../../../services/courseService";
import { ArrowLeftIcon, ImagePlusIcon } from "../../../components/icons/Icons";

export default function ManageCreateCoursePage() {
  const data = useLoaderData();
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditMode = !!data?.course;
  const [serverError, setServerError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm({
    resolver: zodResolver(isEditMode ? updateCourseSchema : createCourseSchema),
    defaultValues: {
      name: data?.course?.name ?? "",
      tagline: data?.course?.tagline ?? "",
      categoryId: data?.course?.category?._id ?? data?.course?.categoryId ?? "",
      description: data?.course?.description ?? ""
    }
  });

  useEffect(() => {
    const categoryId = data?.course?.category?._id ?? data?.course?.categoryId ?? "";
    if (categoryId) setValue("categoryId", String(categoryId));
  }, [data?.course, setValue]);

  const [file, setFile] = useState(null);
  const inputFileRef = useRef(null);

  const mutateCreate = useMutation({
    mutationFn: (payload) => createCourse(payload)
  });

  const mutateUpdate = useMutation({
    mutationFn: (payload) => updateCourse(payload, id)
  });

  const onSubmit = async (values) => {
    setServerError(null);
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      if (file) formData.append("thumbnail", file);
      formData.append("tagline", values.tagline);
      formData.append("categoryId", String(values.categoryId));
      formData.append("description", values.description);

      if (isEditMode) {
        await mutateUpdate.mutateAsync(formData);
      } else {
        await mutateCreate.mutateAsync(formData);
      }

      navigate("/manager/courses");
    } catch (error) {
      setServerError(error?.response?.data?.message || "Failed to save course. Please try again.");
    }
  };

  const isPending = isEditMode ? mutateUpdate.isPending : mutateCreate.isPending;
  const previewSrc = file ? URL.createObjectURL(file) : data?.course?.thumbnail_url;

  return (
    <div className="flex flex-col gap-6 max-w-3xl w-full mx-auto">
      <div>
        <Link
          to="/manager/courses"
          className="inline-flex items-center gap-2 font-display font-extrabold text-sm text-[#6E655B] hover:text-[#2D9F5D] mb-3">
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Courses</span>
        </Link>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-[#2B2620]">
          {isEditMode ? "Edit Course" : "Create New Course"}
        </h1>
        <p className="text-sm text-[#6E655B] mt-1">
          {isEditMode ? "Update your course title, category, and cover image." : "Set up the foundation of a new learning path."}
        </p>
      </div>

      {serverError && (
        <div role="alert" className="p-4 rounded-2xl bg-[#FDECEC] border-2 border-[#F5BFC4] text-[#B02A37] text-sm font-medium">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="card-tactile p-6 sm:p-8 flex flex-col gap-6">
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="course-name" className="font-display font-bold text-sm text-[#2B2620]">
              Course Name
            </label>
            <div className="input-tactile px-4 py-3">
              <input
                id="course-name"
                {...register("name")}
                placeholder="e.g. Modern React Fundamentals"
                className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
              />
            </div>
            {errors?.name?.message && <span className="text-[#DC3D4B] text-xs font-medium">{errors.name.message}</span>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="course-tagline" className="font-display font-bold text-sm text-[#2B2620]">
              Tagline
            </label>
            <div className="input-tactile px-4 py-3">
              <input
                id="course-tagline"
                {...register("tagline")}
                placeholder="Short motivating summary"
                className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
              />
            </div>
            {errors?.tagline?.message && (
              <span className="text-[#DC3D4B] text-xs font-medium">{errors.tagline.message}</span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="course-category" className="font-display font-bold text-sm text-[#2B2620]">
            Category
          </label>
          <div className="input-tactile px-4 py-3">
            <select
              id="course-category"
              {...register("categoryId")}
              className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620]">
              <option value="">Choose a category</option>
              {data?.categories?.data?.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          {errors?.categoryId?.message && (
            <span className="text-[#DC3D4B] text-xs font-medium">{errors.categoryId.message}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-display font-bold text-sm text-[#2B2620]">Course Cover Thumbnail</label>
          <div className="relative h-52 w-full rounded-2xl border-2 border-dashed border-[#D5CCC0] hover:border-[#2D9F5D] overflow-hidden bg-[#FAF8F5] transition-colors">
            {previewSrc ? (
              <button
                type="button"
                onClick={() => inputFileRef.current?.click()}
                className="w-full h-full relative group cursor-pointer">
                <img src={previewSrc} className="w-full h-full object-cover" alt="Course cover preview" />
                <div className="absolute inset-0 bg-[#2B2620]/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-display font-bold text-sm">
                  Click to change thumbnail
                </div>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => inputFileRef.current?.click()}
                className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#6E655B] cursor-pointer">
                <ImagePlusIcon className="w-8 h-8 text-[#2D9F5D]" />
                <span className="font-display font-bold text-sm">Upload course thumbnail</span>
                <span className="text-xs text-[#9A9084]">PNG or JPG recommended (16:10)</span>
              </button>
            )}
          </div>

          <input
            ref={inputFileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                setFile(e.target.files[0]);
                setValue("thumbnail", e.target.files[0], { shouldValidate: true });
              }
            }}
          />
          {errors?.thumbnail?.message && (
            <span className="text-[#DC3D4B] text-xs font-medium">{errors.thumbnail.message}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="course-description" className="font-display font-bold text-sm text-[#2B2620]">
            Description
          </label>
          <div className="input-tactile p-4">
            <textarea
              id="course-description"
              {...register("description")}
              rows={4}
              placeholder="Explain what learners will build and understand in this course..."
              className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084] resize-y"
            />
          </div>
          {errors?.description?.message && (
            <span className="text-[#DC3D4B] text-xs font-medium">{errors.description.message}</span>
          )}
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
          <Link to="/manager/courses" className="btn-secondary w-full py-3.5 text-sm">
            Cancel
          </Link>
          <button type="submit" disabled={isPending} className="btn-primary w-full py-3.5 text-sm">
            {isPending ? "Saving..." : isEditMode ? "Save Changes" : "Create Course"}
          </button>
        </div>
      </form>
    </div>
  );
}
