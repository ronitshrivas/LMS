import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { signInSchema } from "../../utils/zodSchema";
import { useMutation } from "@tanstack/react-query";
import { postSignIn } from "../../services/authServices";
import { STRORAGE_KEY } from "../../utils/const";
import secureLocalStorage from "react-secure-storage";
import PropTypes from "prop-types";
import { LockIcon, MailIcon, SproutBuddy } from "../../components/icons/Icons";

export default function SignInPage({ type = "manager" }) {
  const isManager = type === "manager";
  const [serverError, setServerError] = useState(null);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(signInSchema)
  });

  const fillDemoCredentials = () => {
    setValue("email", isManager ? "admin@mail.com" : "student@mail.com", { shouldValidate: true });
    setValue("password", "admin123", { shouldValidate: true });
    setServerError(null);
  };

  const { isPending, mutateAsync } = useMutation({
    mutationFn: (data) => postSignIn(data)
  });

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setServerError(null);
    try {
      const response = await mutateAsync(data);
      secureLocalStorage.setItem(STRORAGE_KEY, response.data);

      if (response.data.role === "manager") {
        navigate("/manager", { replace: true });
      } else {
        navigate("/student", { replace: true });
      }
    } catch (error) {
      setServerError(error?.response?.data?.message || "Invalid email or password. Please try again.");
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
        <div className="w-full max-w-4xl grid lg:grid-cols-12 gap-8 items-center">
          {/* Left friendly welcome column */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <SproutBuddy mood="happy" className="w-24 h-24 mb-4" />
            <h1 className="font-display font-black text-3xl sm:text-4xl leading-tight text-[#2B2620]">
              Good to see you <span className="text-[#2D9F5D]">again!</span>
            </h1>
            <p className="mt-3 text-[#6E655B] text-base leading-relaxed">
              {isManager
                ? "Sign in to manage your courses, organize lessons, and support your students."
                : "Sign in to continue your lessons, keep your streak alive, and earn XP."}
            </p>
          </div>

          {/* Right tactile login card */}
          <div className="lg:col-span-7">
            <div className="card-tactile p-6 sm:p-8">
              {/* Role switcher */}
              <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#F3EFE8] mb-6">
                <Link
                  to="/manager/sign-in"
                  className={`py-2.5 text-center rounded-xl font-display font-extrabold text-sm transition-all ${
                    isManager
                      ? "bg-white text-[#2D9F5D] border-2 border-[#E6DFD5]"
                      : "text-[#6E655B] hover:text-[#2B2620]"
                  }`}>
                  Manager
                </Link>
                <Link
                  to="/student/sign-in"
                  className={`py-2.5 text-center rounded-xl font-display font-extrabold text-sm transition-all ${
                    !isManager
                      ? "bg-white text-[#2D9F5D] border-2 border-[#E6DFD5]"
                      : "text-[#6E655B] hover:text-[#2B2620]"
                  }`}>
                  Student
                </Link>
              </div>

              <h2 className="font-display font-extrabold text-2xl text-[#2B2620]">
                Sign In to {isManager ? "Manager" : "Student"} Workspace
              </h2>
              <p className="text-sm text-[#6E655B] mt-1">Enter your registered email and password below.</p>

              {serverError && (
                <div
                  role="alert"
                  className="mt-5 p-3.5 rounded-xl bg-[#FDECEC] border-2 border-[#F5BFC4] text-[#B02A37] text-sm font-medium">
                  {serverError}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-5">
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
                      autoComplete="current-password"
                      className="w-full outline-none bg-transparent text-sm font-medium text-[#2B2620] placeholder:text-[#9A9084]"
                      placeholder="Enter your password"
                      {...register("password")}
                    />
                  </div>
                  {errors.password?.message && (
                    <p className="text-[#DC3D4B] text-xs font-medium">{errors.password.message}</p>
                  )}
                </div>

                <button disabled={isPending} type="submit" className="btn-primary w-full py-3.5 text-base mt-1">
                  {isPending ? "Signing In..." : `Sign In as ${isManager ? "Manager" : "Student"}`}
                </button>
              </form>

              <div className="mt-5 p-3.5 rounded-2xl bg-[#FAF8F5] border-2 border-[#E6DFD5] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="text-xs text-[#6E655B]">
                  <p className="font-display font-extrabold text-[#2B2620]">
                    {isManager ? "Demo Admin Manager" : "Demo Admin Student"}
                  </p>
                  <p className="mt-0.5">{isManager ? "admin@mail.com" : "student@mail.com"} / admin123</p>
                </div>
                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  className="btn-secondary px-3.5 py-2 text-xs whitespace-nowrap">
                  Fill Demo Login
                </button>
              </div>

              {isManager && (
                <p className="mt-5 text-center text-sm text-[#6E655B]">
                  New to Steam Innovation Nepal?{" "}
                  <Link to="/manager/sign-up" className="font-display font-extrabold text-[#2D9F5D] hover:underline">
                    Create a Manager Account
                  </Link>
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

SignInPage.propTypes = {
  type: PropTypes.string
};
