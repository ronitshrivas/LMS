import React, { useState, useRef, useEffect } from "react";
import secureLocalStorage from "react-secure-storage";
import { MANAGER_SESSION, STRORAGE_KEY, STUDENT_SESSION } from "../utils/const";
import { Link, useNavigate, useRouteLoaderData } from "react-router-dom";
import { LogoutIcon, MenuIcon, PlusIcon } from "./icons/Icons";

export default function Header({ type = "manager", onOpenMobileMenu }) {
  const session = useRouteLoaderData(type === "manager" ? MANAGER_SESSION : STUDENT_SESSION);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleLogout = () => {
    secureLocalStorage.removeItem(STRORAGE_KEY);
    navigate(`/${type}/sign-in`, { replace: true });
  };

  const initial = session?.name?.charAt(0)?.toUpperCase() ?? "U";

  return (
    <header className="sticky top-0 z-20 bg-[#FAF8F5]/95 backdrop-blur-sm border-b-2 border-[#E6DFD5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {onOpenMobileMenu && (
            <button
              type="button"
              onClick={onOpenMobileMenu}
              className="lg:hidden p-2.5 rounded-xl bg-white border-2 border-[#E6DFD5] text-[#2B2620] hover:bg-[#F3EFE8] cursor-pointer"
              aria-label="Open navigation menu">
              <MenuIcon className="w-5 h-5" />
            </button>
          )}
          <div className="min-w-0">
            <p className="font-display font-extrabold text-sm sm:text-base text-[#2B2620] truncate">
              Hi, {session?.name || "Learner"}
            </p>
            <p className="text-xs text-[#6E655B] capitalize hidden sm:block">
              {type === "manager" ? "Course Manager Workspace" : "Student Learning Workspace"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {type === "manager" && (
            <Link to="/manager/courses/create" className="btn-primary px-4 py-2 text-xs sm:text-sm whitespace-nowrap">
              <PlusIcon className="w-4 h-4" />
              <span className="hidden sm:inline">New Course</span>
              <span className="sm:hidden">New</span>
            </Link>
          )}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              className="flex items-center gap-2.5 p-1 pr-3 rounded-full bg-white border-2 border-[#E6DFD5] hover:border-[#D5CCC0] transition-colors cursor-pointer">
              <div className="w-9 h-9 rounded-full overflow-hidden bg-[#2D9F5D] flex items-center justify-center text-white font-display font-extrabold text-sm shrink-0">
                {session?.role === "student" && session?.photo_url ? (
                  <img src={session.photo_url} className="w-full h-full object-cover" alt={session.name} />
                ) : (
                  initial
                )}
              </div>
              <span className="hidden sm:inline font-display font-bold text-sm text-[#2B2620] max-w-[140px] truncate">
                {session?.name}
              </span>
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-56 card-tactile p-3 z-30 animate-fade-up">
                <div className="px-3 py-2 border-b-2 border-[#F3EFE8] mb-2">
                  <p className="font-display font-extrabold text-sm text-[#2B2620] truncate">{session?.name}</p>
                  <p className="text-xs text-[#6E655B] truncate">{session?.email}</p>
                </div>
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                  className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-sm font-display font-extrabold text-[#DC3D4B] hover:bg-[#FDECEC] transition-colors cursor-pointer">
                  <LogoutIcon className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
