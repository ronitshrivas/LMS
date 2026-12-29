import React, { useState } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { mutateContentSchema } from "../../../utils/zodSchema";
import { useMutation } from "@tanstack/react-query";
import { createContent, updateContent } from "../../../services/courseService";
import { Link, useLoaderData, useNavigate, useParams } from "react-router-dom";
import { ArrowLeftIcon } from "../../../components/icons/Icons";

export default function ManageCourseContentCreatePage() {
  const content = useLoaderData();
  const { id, contentId } = useParams();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState(null);

  const isEditMode = content !== undefined;

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm({
    resolver: zodResolver(mutateContentSchema),
    defaultValues: {
      title: content?.title ?? "",
      type: content?.type ?? "",
      youtubeId: content?.youtubeId ?? "",
      text: content?.text ?? ""
    }
  });

  const mutateCreate = useMutation({
    mutationFn: (data) => createContent(data)
  });

  const mutateUpdate = useMutation({
    mutationFn: (data) => updateContent(data, contentId)
  });

  const onSubmit = async (values) => {
    setServerError(null);
    try {
      if (!isEditMode) {
        await mutateCreate.mutateAsync({ ...values, courseId: id });
      } else {
        await mutateUpdate.mutateAsync({ ...values, courseId: id });
      }
      navigate(`/manager/courses/${id}`);
    } catch (error) {
      setServerError(error?.response?.data?.message || "Failed to save lesson. Please try again.");
    }
  };

  const type = watch("type");
  const isPending = isEditMode ? mutateUpdate.isPending : mutateCreate.isPending;

  return (
    <div className="flex flex-col gap-6 max-w-3xl w-full mx-auto">
      <div>
        <Link
          to={`/manager/courses/${id}`}
          className="inline-flex items-center gap-2 font-display font-extrabold text-sm text-[#6E655B] hover:text-[#2D9F5D] mb-3">
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Course</span>
        </Link>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-[#2B2620]">
          {isEditMode ? "Edit Lesson" : "Add New Lesson"}
        </h1>
        <p className="text-sm text-[#6E655B] mt-1">
          Create a focused video or reading chapter for your students.
        </p>
      </div>

      {serverError && (
        <div role="alert" className="p-4 rounded-2xl bg-[#FDECEC] border-2 border-[#F5BFC4] text-[#B02A37] text-sm font-medium">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="card-tactile p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="title" className="font-display font-bold text-sm text-[#2B2620]">
            Lesson Title
          </label>
          <div className="input-tactile px-4 py-3">
            <input
              {...register("title")}
              type="text"
              id="title"
              placeholder="e.g. Understanding Component State"
              className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
            />
          </div>
          {errors?.title?.message && <span className="text-[#DC3D4B] text-xs font-medium">{errors.title.message}</span>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="type" className="font-display font-bold text-sm text-[#2B2620]">
            Lesson Format
          </label>
          <div className="input-tactile px-4 py-3">
            <select
              {...register("type")}
              id="type"
              className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620]">
              <option value="">Choose lesson format</option>
              <option value="video">Video Lesson (YouTube)</option>
              <option value="text">Reading Lesson (Rich Text)</option>
            </select>
          </div>
          {errors?.type?.message && <span className="text-[#DC3D4B] text-xs font-medium">{errors.type.message}</span>}
        </div>

        {type === "video" && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="video" className="font-display font-bold text-sm text-[#2B2620]">
              YouTube Video ID
            </label>
            <div className="input-tactile px-4 py-3">
              <input
                {...register("youtubeId")}
                type="text"
                id="video"
                placeholder="e.g. dQw4w9WgXcQ (the ID after v=)"
                className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
              />
            </div>
            <span className="text-xs text-[#6E655B]">
              Paste only the 11-character video ID from the YouTube URL.
            </span>
            {errors?.youtubeId?.message && (
              <span className="text-[#DC3D4B] text-xs font-medium">{errors.youtubeId.message}</span>
            )}
          </div>
        )}

        {type === "text" && (
          <div className="flex flex-col gap-1.5">
            <label className="font-display font-bold text-sm text-[#2B2620]">Reading Content</label>
            <div className="rounded-2xl overflow-hidden border-2 border-[#E6DFD5] bg-white">
              <CKEditor
                editor={ClassicEditor}
                config={{
                  placeholder: "Write a clear, comfortable reading chapter here..."
                }}
                data={watch("text") || ""}
                onChange={(event, editor) => {
                  setValue("text", editor.getData(), { shouldValidate: true });
                }}
              />
            </div>
            {errors?.text?.message && <span className="text-[#DC3D4B] text-xs font-medium">{errors.text.message}</span>}
          </div>
        )}

        <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
          <Link to={`/manager/courses/${id}`} className="btn-secondary w-full py-3.5 text-sm">
            Cancel
          </Link>
          <button type="submit" disabled={isPending} className="btn-primary w-full py-3.5 text-sm">
            {isPending ? "Saving..." : isEditMode ? "Save Lesson" : "Add Lesson"}
          </button>
        </div>
      </form>
    </div>
  );
}
