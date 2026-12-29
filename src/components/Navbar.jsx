import React from "react";
import { Link } from "react-router-dom";
import BrandLogo from "./common/BrandLogo";

export default function Navbar({ showAnchors = false }) {
  return (
    <div className="flex items-center justify-between w-full gap-4">
      <BrandLogo to="/" />

      {showAnchors && (
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          <a
            href="#how-it-works"
            className="font-display font-bold text-sm text-[#6E655B] hover:text-[#2D9F5D] transition-colors">
            How it works
          </a>
          <a
            href="#workspaces"
            className="font-display font-bold text-sm text-[#6E655B] hover:text-[#2D9F5D] transition-colors">
            Workspaces
          </a>
        </nav>
      )}

      <div className="flex items-center gap-2.5 sm:gap-3">
        <Link to="/student/sign-in" className="btn-secondary px-4 py-2.5 text-sm whitespace-nowrap">
          Student Sign In
        </Link>
        <Link to="/manager/sign-in" className="btn-primary px-4 py-2.5 text-sm whitespace-nowrap">
          Manager Sign In
        </Link>
      </div>
    </div>
  );
}
