import React from "react";
import { Link, useRouteError } from "react-router-dom";
import { SproutBuddy } from "../icons/Icons";

export default function RouteError() {
  const error = useRouteError();
  const message =
    error?.response?.data?.message ||
    error?.statusText ||
    error?.message ||
    "We couldn't load this page right now. Make sure the backend server is running and try again.";

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF8F5] text-[#2B2620] p-6">
      <div className="card-tactile p-8 sm:p-10 max-w-md w-full text-center">
        <SproutBuddy mood="empty" className="w-20 h-20 mx-auto mb-4" />
        <h1 className="font-display font-black text-2xl text-[#2B2620]">Oops, something went sideways</h1>
        <p className="text-sm text-[#6E655B] mt-2 leading-relaxed">{message}</p>
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-primary w-full py-3 text-sm">
            Try Again
          </button>
          <Link to="/" className="btn-secondary w-full py-3 text-sm">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
