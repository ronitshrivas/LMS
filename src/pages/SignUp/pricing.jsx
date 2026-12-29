import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import { useMutation } from "@tanstack/react-query";
import { postSignup } from "../../services/authServices";
import PropTypes from "prop-types";
import { ArrowLeftIcon, CheckCircleIcon, SproutBuddy } from "../../components/icons/Icons";

export default function Pricing({ data, onBack }) {
  const [errorMsg, setErrorMsg] = useState(null);

  const { isPending, mutateAsync } = useMutation({
    mutationFn: () => postSignup(data)
  });

  const submitData = async () => {
    setErrorMsg(null);
    try {
      if (!data) return;
      const response = await mutateAsync();
      if (response?.data?.midtrans_payment_url) {
        window.location.replace(response.data.midtrans_payment_url);
      } else {
        setErrorMsg("Payment checkout URL was not returned. Please check your server configuration.");
      }
    } catch (error) {
      setErrorMsg(error?.response?.data?.message || "Failed to initialize checkout. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#2B2620]">
      <header className="border-b-2 border-[#E6DFD5] bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5">
          <Navbar />
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-10">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 font-display font-bold text-sm text-[#6E655B] hover:text-[#2B2620] mb-6 cursor-pointer">
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Back to account details</span>
          </button>
        )}

        <div className="text-center mb-8">
          <SproutBuddy mood="celebrate" className="w-20 h-20 mx-auto mb-3" />
          <h1 className="font-display font-black text-3xl sm:text-4xl text-[#2B2620]">
            Activate Your <span className="text-[#2D9F5D]">Manager Workspace</span>
          </h1>
          <p className="mt-2 text-[#6E655B] text-base">
            Step 2 of 2 — Complete a one-time checkout to unlock unlimited courses and students for{" "}
            <span className="font-semibold text-[#2B2620]">{data?.email}</span>.
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-2xl bg-[#FDECEC] border-2 border-[#F5BFC4] text-[#B02A37] text-sm font-medium">
            {errorMsg}
          </div>
        )}

        <div className="card-tactile p-7 sm:p-9 max-w-xl mx-auto">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b-2 border-[#F3EFE8]">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#E8F7EE] text-[#1F7342] font-display font-extrabold text-xs uppercase tracking-wide mb-2">
                Full Access Plan
              </span>
              <h2 className="font-display font-black text-2xl text-[#2B2620]">Manager Workspace</h2>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-display font-black text-3xl text-[#2D9F5D]">Rp 290.000</p>
              <p className="text-xs text-[#6E655B]">One-time activation via Midtrans</p>
            </div>
          </div>

          <ul className="mt-6 flex flex-col gap-3.5">
            {[
              "Create unlimited courses with video & rich text lessons",
              "Register and enroll students across your courses",
              "Real-time course completion and engagement overview",
              "Playful student learning path with streaks & XP"
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-[#2D9F5D] shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-[#2B2620]">{feature}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={submitData}
            disabled={isPending}
            className="btn-primary w-full py-4 text-base mt-8">
            {isPending ? "Redirecting to Checkout..." : "Proceed to Midtrans Checkout"}
          </button>
        </div>
      </main>
    </div>
  );
}

Pricing.propTypes = {
  data: PropTypes.object,
  onBack: PropTypes.func
};
