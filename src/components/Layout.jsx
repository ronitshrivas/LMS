import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet, useLoaderData, useMatch } from "react-router-dom";

export default function LayoutDashboard({ isAdmin = true }) {
  const session = useLoaderData();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isManagerPreviewPage = useMatch("/manager/courses/:id/preview");
  const isStudentPreviewPage = useMatch("/student/detail-course/:id");
  const isPreviewPage = isManagerPreviewPage || isStudentPreviewPage;

  if (isPreviewPage) {
    return <Outlet />;
  }

  return (
    <div className="flex min-h-screen bg-[#FAF8F5] text-[#2B2620]">
      <Sidebar
        isAdmin={isAdmin}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex flex-col flex-1 min-w-0 lg:pl-[272px]">
        <Header
          type={session?.role ?? (isAdmin ? "manager" : "student")}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col gap-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
