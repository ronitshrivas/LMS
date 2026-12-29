import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import secureLocalStorage from "react-secure-storage";
import { STRORAGE_KEY } from "../utils/const";
import BrandLogo from "./common/BrandLogo";
import { BookOpenIcon, HomeIcon, LogoutIcon, SproutBuddy, UsersIcon, XIcon } from "./icons/Icons";

export default function Sidebar({ isAdmin = true, mobileOpen = false, onCloseMobile }) {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = isAdmin
    ? [
        { label: "Overview", to: "/manager", icon: HomeIcon, exact: true },
        { label: "Courses", to: "/manager/courses", icon: BookOpenIcon, exact: false },
        { label: "Students", to: "/manager/students", icon: UsersIcon, exact: false }
      ]
    : [{ label: "My Courses", to: "/student", icon: BookOpenIcon, exact: true }];

  const isActive = (item) => {
    if (item.exact) return location.pathname === item.to;
    return location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
  };

  const handleLogout = () => {
    secureLocalStorage.removeItem(STRORAGE_KEY);
    navigate(isAdmin ? "/manager/sign-in" : "/student/sign-in", { replace: true });
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r-2 border-[#E6DFD5] p-5">
      <div className="flex items-center justify-between mb-8 px-1">
        <BrandLogo to={isAdmin ? "/manager" : "/student"} size="sm" />
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-2 rounded-xl text-[#6E655B] hover:bg-[#F3EFE8] cursor-pointer"
            aria-label="Close navigation menu">
            <XIcon className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex flex-col gap-2 flex-1" aria-label="Workspace navigation">
        <p className="px-3 mb-1 font-display font-extrabold text-[11px] tracking-wider uppercase text-[#9A9084]">
          {isAdmin ? "Manager Menu" : "Learning"}
        </p>

        {navItems.map((item) => {
          const active = isActive(item);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onCloseMobile}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-display font-extrabold text-sm transition-all border-2 ${
                active
                  ? "bg-[#E8F7EE] border-[#2D9F5D] border-b-4 text-[#1F7342]"
                  : "bg-transparent border-transparent text-[#6E655B] hover:bg-[#FAF8F5] hover:text-[#2B2620]"
              }`}>
              <Icon className={`w-5 h-5 shrink-0 ${active ? "text-[#2D9F5D]" : "text-[#9A9084]"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Cozy encouragement card */}
      <div className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-[#E6DFD5] mb-4 flex items-center gap-3">
        <SproutBuddy mood="happy" className="w-11 h-11 shrink-0" />
        <p className="text-xs text-[#6E655B] leading-snug">
          {isAdmin
            ? "Keep lessons bite-sized so students finish with a smile."
            : "A few minutes a day keeps your learning streak growing."}
        </p>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl font-display font-extrabold text-sm text-[#DC3D4B] hover:bg-[#FDECEC] transition-colors cursor-pointer">
        <LogoutIcon className="w-5 h-5 shrink-0" />
        <span>Sign Out</span>
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Rail */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-[272px] z-30">{sidebarContent}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex bg-[#2B2620]/45 backdrop-blur-[2px]"
          onClick={onCloseMobile}>
          <aside className="w-[272px] max-w-[82vw] h-full" onClick={(e) => e.stopPropagation()}>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
