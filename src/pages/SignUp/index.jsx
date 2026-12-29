import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema } from "../../utils/zodSchema";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { postSignup } from "../../services/authServices";
import secureLocalStorage from "react-secure-storage";
import { STRORAGE_KEY } from "../../utils/const";
import { CheckCircleIcon, LockIcon, MailIcon, SproutBuddy, UserIcon } from "../../components/icons/Icons";

export default function SignUpPage() {
  const [serverError, setServerError] = useState(null);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(signUpSchema)
  });

  const { isPending, mutateAsync } = useMutation({
    mutationFn: (payload) => postSignup(payload)
  });

  const onSubmit = async (data) => {
    setServerError(null);
    try {
      const response = await mutateAsync(data);
      if (response?.data?.token) {
        secureLocalStorage.setItem(STRORAGE_KEY, response.data);
        navigate("/manager", { replace: true });
      } else {
        navigate("/manager/sign-in", { replace: true });
      }
    } catch (error) {
      setServerError(error?.response?.data?.message || "Failed to create account. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#2B2620]">
      <header className="border-b-2 border-[#E6DFD5] bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5">
          <Navbar />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10">
        <div className="w-full max-w-5xl grid lg:grid-cols-12 gap-10 items-center">
          {/* Left signup form */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="card-tactile p-6 sm:p-8">
              <h2 className="font-display font-extrabold text-2xl text-[#2B2620]">Create Manager Account</h2>
              <p className="text-sm text-[#6E655B] mt-1">
                Sign up and jump straight into your workspace — no payment setup required.
              </p>

              {serverError && (
                <div
                  role="alert"
                  className="mt-5 p-3.5 rounded-xl bg-[#FDECEC] border-2 border-[#F5BFC4] text-[#B02A37] text-sm font-medium">
                  {serverError}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="font-display font-bold text-sm text-[#2B2620]">
                    Full Name
                  </label>
                  <div className="input-tactile flex items-center gap-3 px-4 py-3">
                    <UserIcon className="w-5 h-5 text-[#9A9084] shrink-0" />
                    <input
                      type="text"
                      id="name"
                      autoComplete="name"
                      className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
                      placeholder="Write your full name"
                      {...register("name")}
                    />
                  </div>
                  {errors.name?.message && <p className="text-[#DC3D4B] text-xs font-medium">{errors.name.message}</p>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="font-display font-bold text-sm text-[#2B2620]">
                    Email Address
                  </label>
                  <div className="input-tactile flex items-center gap-3 px-4 py-3">
                    <MailIcon className="w-5 h-5 text-[#9A9084] shrink-0" />
                    <input
                      type="email"
                      id="email"
                      autoComplete="email"
                      className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
                      placeholder="you@example.com"
                      {...register("email")}
                    />
                  </div>
                  {errors.email?.message && (
                    <p className="text-[#DC3D4B] text-xs font-medium">{errors.email.message}</p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="password" className="font-display font-bold text-sm text-[#2B2620]">
                    Password
                  </label>
                  <div className="input-tactile flex items-center gap-3 px-4 py-3">
                    <LockIcon className="w-5 h-5 text-[#9A9084] shrink-0" />
                    <input
                      type="password"
                      id="password"
                      autoComplete="new-password"
                      className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
                      placeholder="Create a secure password (min. 5 chars)"
                      {...register("password")}
                    />
                  </div>
                  {errors.password?.message && (
                    <p className="text-[#DC3D4B] text-xs font-medium">{errors.password.message}</p>
                  )}
                </div>

                <button disabled={isPending} type="submit" className="btn-primary w-full py-3.5 text-base mt-1">
                  {isPending ? "Creating Account..." : "Create Account & Enter"}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-[#6E655B]">
                Already have an account?{" "}
                <Link to="/manager/sign-in" className="font-display font-extrabold text-[#2D9F5D] hover:underline">
                  Sign In
                </Link>
              </p>
            </div>
          </div>

          {/* Right value column */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-start">
            <SproutBuddy mood="happy" className="w-20 h-20 mb-4" />
            <h1 className="font-display font-black text-3xl sm:text-4xl leading-tight text-[#2B2620]">
              Start your teaching{" "}
              <span className="text-[#2D9F5D]">workspace today.</span>
            </h1>
            <p className="mt-3 text-[#6E655B] text-base leading-relaxed">
              Give your students a cheerful, structured learning experience with video and reading lessons.
            </p>

            <div className="mt-7 flex flex-col gap-3.5 w-full">
              {[
                {
                  title: "Structured Video & Text Courses",
                  desc: "Organize chapters cleanly with YouTube embeds and rich formatted articles."
                },
                {
                  title: "Student Enrollment Management",
                  desc: "Create student accounts and assign them to courses in seconds."
                },
                {
                  title: "Real Progress, Streaks & XP",
                  desc: "Keep learners motivated with visible completion bars and daily streaks."
                }
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border-2 border-[#E6DFD5]">
                  <CheckCircleIcon className="w-6 h-6 text-[#2D9F5D] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-extrabold text-base text-[#2B2620]">{item.title}</h3>
                    <p className="text-sm text-[#6E655B] mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
