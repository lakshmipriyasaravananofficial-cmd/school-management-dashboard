
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

function SidebarContent() {
  const pathname = usePathname();

  const isClassesActive = pathname.startsWith("/classes");
  const isStudentsActive = pathname.startsWith("/students");

  return (
    <aside className="sticky top-0 self-start w-56 min-w-56 h-screen overflow-y-auto bg-white border-r border-[#DCE1E8] px-4 py-5 shrink-0">
      <div className="flex items-center gap-2 mb-8 px-1">
        <div className="w-7 h-7 rounded-md bg-[#2350C8] flex items-center justify-center text-white font-bold">
          ✓
        </div>
      </div>

      <nav className="space-y-2">
        <Link
          href="/classes"
          className={`block rounded-md px-3 py-2 text-sm transition ${
            isClassesActive
              ? "bg-[#E8EDFA] text-[#2350C8] font-semibold"
              : "text-[#5A6573] hover:bg-gray-100"
          }`}
        >
          Classes
        </Link>

        <Link
          href="/students"
          className={`block rounded-md px-3 py-2 text-sm transition ${
            isStudentsActive
              ? "bg-[#E8EDFA] text-[#2350C8] font-semibold"
              : "text-[#5A6573] hover:bg-gray-100"
          }`}
        >
          Students
        </Link>
      </nav>
    </aside>
  );
}

export default function Sidebar() {
  return (
    <Suspense
      fallback={
        <aside className="w-56 min-w-56 h-screen bg-white border-r border-[#DCE1E8] px-4 py-5 shrink-0">
          <div className="w-7 h-7 rounded-md bg-[#2350C8] flex items-center justify-center text-white font-bold">
            ✓
          </div>
        </aside>
      }
    >
      <SidebarContent />
    </Suspense>
  );
}
