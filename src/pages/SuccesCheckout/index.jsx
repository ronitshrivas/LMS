import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { SproutBuddy } from "../../components/icons/Icons";

export default function SuccesCheckoutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#2B2620]">
      <header className="border-b-2 border-[#E6DFD5] bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5">
          <Navbar />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12">
        <div className="card-tactile p-8 sm:p-10 max-w-lg w-full text-center animate-fade-up">
          <SproutBuddy mood="celebrate" className="w-24 h-24 mx-auto mb-4" />
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8F7EE] text-[#1F7342] font-display font-extrabold text-xs uppercase tracking-wide">
            Checkout Complete
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-[#2B2620] mt-3">
            Your workspace is ready!
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#6E655B] leading-relaxed">
            Payment has been received. Sign in to your Manager account to create your first course and invite students.
          </p>
          <Link to="/manager/sign-in" className="btn-primary px-8 py-3.5 text-base mt-7 w-full sm:w-auto">
            Sign In to Manager Workspace
          </Link>
        </div>
      </main>
    </div>
  );
}
