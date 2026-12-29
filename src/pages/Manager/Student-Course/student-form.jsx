import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useLoaderData, useNavigate, useParams } from "react-router-dom";
import { addStudentCourseSchema } from "../../../utils/zodSchema";
import { useMutation } from "@tanstack/react-query";
import { addStudentsCourse } from "../../../services/courseService";
import { ArrowLeftIcon, UsersIcon } from "../../../components/icons/Icons";

export default function StudentForm() {
  const students = useLoaderData() ?? [];
  const { id } = useParams();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(addStudentCourseSchema)
  });

  const { isPending, mutateAsync } = useMutation({
    mutationFn: (payload) => addStudentsCourse(payload, id)
  });

  const onSubmit = async (values) => {
    setServerError(null);
    try {
      await mutateAsync(values);
      navigate(`/manager/courses/students/${id}`);
    } catch (error) {
      setServerError(error?.response?.data?.message || "Failed to enroll student. Please try again.");
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-xl w-full mx-auto">
      <div>
        <Link
          to={`/manager/courses/students/${id}`}
          className="inline-flex items-center gap-2 font-display font-extrabold text-sm text-[#6E655B] hover:text-[#2D9F5D] mb-3">
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Enrolled Students</span>
        </Link>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-[#2B2620]">Enroll Student</h1>
        <p className="text-sm text-[#6E655B] mt-1">Select a registered student to grant access to this course.</p>
      </div>

      {serverError && (
        <div role="alert" className="p-4 rounded-2xl bg-[#FDECEC] border-2 border-[#F5BFC4] text-[#B02A37] text-sm font-medium">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="card-tactile p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="studentId" className="font-display font-bold text-sm text-[#2B2620]">
            Select Student
          </label>
          <div className="input-tactile flex items-center gap-3 px-4 py-3">
            <UsersIcon className="w-5 h-5 text-[#9A9084] shrink-0" />
            <select
              {...register("studentId")}
              id="studentId"
              className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620]">
              <option value="">Choose a student</option>
              {students.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          {errors?.studentId?.message && (
            <span className="text-[#DC3D4B] text-xs font-medium">{errors.studentId.message}</span>
          )}
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-3">
          <Link to={`/manager/courses/students/${id}`} className="btn-secondary w-full py-3.5 text-sm">
            Cancel
          </Link>
          <button type="submit" disabled={isPending} className="btn-primary w-full py-3.5 text-sm">
            {isPending ? "Enrolling..." : "Enroll Student"}
          </button>
        </div>
      </form>
    </div>
  );
}
