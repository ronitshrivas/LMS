import { zodResolver } from "@hookform/resolvers/zod";
import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { createStudentSchema, updateStudentSchema } from "../../../utils/zodSchema";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { createStudents, updateStudents } from "../../../services/studentServices";
import { ArrowLeftIcon, ImagePlusIcon, LockIcon, MailIcon, UserIcon } from "../../../components/icons/Icons";

export default function ManageStudentCreatePage() {
  const student = useLoaderData();
  const isEditMode = student !== undefined;
  const [serverError, setServerError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm({
    resolver: zodResolver(isEditMode ? updateStudentSchema : createStudentSchema),
    defaultValues: {
      name: student?.name ?? "",
      email: student?.email ?? ""
    }
  });

  const mutateCreate = useMutation({
    mutationFn: (data) => createStudents(data)
  });

  const mutateUpdate = useMutation({
    mutationFn: (data) => updateStudents(data, student?._id)
  });

  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const inputFileRef = useRef(null);

  const onSubmit = async (values) => {
    setServerError(null);
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("email", values.email);
      if (values.password) formData.append("password", values.password);
      if (file) formData.append("avatar", file);

      if (!isEditMode) {
        await mutateCreate.mutateAsync(formData);
      } else {
        await mutateUpdate.mutateAsync(formData);
      }

      navigate("/manager/students");
    } catch (error) {
      setServerError(error?.response?.data?.message || "Failed to save student. Please try again.");
    }
  };

  const isPending = mutateCreate.isPending || mutateUpdate.isPending;
  const previewSrc = file ? URL.createObjectURL(file) : student?.photo_url;

  return (
    <div className="flex flex-col gap-6 max-w-xl w-full mx-auto">
      <div>
        <Link
          to="/manager/students"
          className="inline-flex items-center gap-2 font-display font-extrabold text-sm text-[#6E655B] hover:text-[#2D9F5D] mb-3">
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Students</span>
        </Link>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-[#2B2620]">
          {isEditMode ? "Edit Student" : "Register New Student"}
        </h1>
        <p className="text-sm text-[#6E655B] mt-1">
          {isEditMode ? "Update student profile details." : "Create an account so this learner can sign in and study."}
        </p>
      </div>

      {serverError && (
        <div role="alert" className="p-4 rounded-2xl bg-[#FDECEC] border-2 border-[#F5BFC4] text-[#B02A37] text-sm font-medium">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="card-tactile p-6 sm:p-8 flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="font-display font-bold text-sm text-[#2B2620]">Student Avatar</label>
          <div className="relative h-44 w-full rounded-2xl border-2 border-dashed border-[#D5CCC0] hover:border-[#2D9F5D] overflow-hidden bg-[#FAF8F5] transition-colors">
            {previewSrc ? (
              <button
                type="button"
                onClick={() => inputFileRef.current?.click()}
                className="w-full h-full relative group cursor-pointer">
                <img src={previewSrc} className="w-full h-full object-cover" alt="Avatar preview" />
                <div className="absolute inset-0 bg-[#2B2620]/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-display font-bold text-sm">
                  Click to change photo
                </div>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => inputFileRef.current?.click()}
                className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#6E655B] cursor-pointer">
                <ImagePlusIcon className="w-8 h-8 text-[#2D9F5D]" />
                <span className="font-display font-bold text-sm">Upload student photo</span>
              </button>
            )}
          </div>
          <input
            type="file"
            ref={inputFileRef}
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const fileUploaded = e.target.files?.[0];
              if (fileUploaded) {
                setFile(fileUploaded);
                setValue("avatar", fileUploaded, { shouldValidate: true });
              }
            }}
          />
          {errors?.avatar?.message && <span className="text-[#DC3D4B] text-xs font-medium">{errors.avatar.message}</span>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="font-display font-bold text-sm text-[#2B2620]">
            Full Name
          </label>
          <div className="input-tactile flex items-center gap-3 px-4 py-3">
            <UserIcon className="w-5 h-5 text-[#9A9084] shrink-0" />
            <input
              {...register("name")}
              id="name"
              type="text"
              placeholder="Write student full name"
              className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
            />
          </div>
          {errors?.name?.message && <span className="text-[#DC3D4B] text-xs font-medium">{errors.name.message}</span>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="font-display font-bold text-sm text-[#2B2620]">
            Email Address
          </label>
          <div className="input-tactile flex items-center gap-3 px-4 py-3">
            <MailIcon className="w-5 h-5 text-[#9A9084] shrink-0" />
            <input
              {...register("email")}
              id="email"
              type="email"
              placeholder="student@example.com"
              className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
            />
          </div>
          {errors?.email?.message && <span className="text-[#DC3D4B] text-xs font-medium">{errors.email.message}</span>}
        </div>

        {!isEditMode && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="font-display font-bold text-sm text-[#2B2620]">
              Password
            </label>
            <div className="input-tactile flex items-center gap-3 px-4 py-3">
              <LockIcon className="w-5 h-5 text-[#9A9084] shrink-0" />
              <input
                {...register("password")}
                id="password"
                type="password"
                placeholder="Set initial login password"
                className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
              />
            </div>
            {errors?.password?.message && (
              <span className="text-[#DC3D4B] text-xs font-medium">{errors.password.message}</span>
            )}
          </div>
        )}

        <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
          <Link to="/manager/students" className="btn-secondary w-full py-3.5 text-sm">
            Cancel
          </Link>
          <button type="submit" disabled={isPending} className="btn-primary w-full py-3.5 text-sm">
            {isPending ? "Saving..." : isEditMode ? "Save Changes" : "Register Student"}
          </button>
        </div>
      </form>
    </div>
  );
}
