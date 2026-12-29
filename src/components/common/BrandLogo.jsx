import React from "react";
import { Link } from "react-router-dom";

export default function BrandLogo({ to = "/", size = "md" }) {
  const iconSize = size === "sm" ? "w-8 h-8" : "w-10 h-10";
  const textSize = size === "sm" ? "text-xl" : "text-2xl";

  return (
    <Link to={to} className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div
        className={`${iconSize} rounded-2xl bg-[#2D9F5D] border-2 border-[#1F7342] border-b-4 flex items-center justify-center transition-transform duration-150 group-hover:-translate-y-0.5`}>
        <svg className="w-6 h-6 text-white" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 22V12M14 12C14 8 10 5 6 7C5 11 9 14 14 12ZM14 12C15 7.5 19.5 5 22.5 7.5C23 11.5 18.5 14.5 14 12Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.22"
          />
        </svg>
      </div>
      <span className={`font-display font-black tracking-tight text-[#2B2620] ${textSize}`}>
        Steam Innovation Nepal
      </span>
    </Link>
  );
}
