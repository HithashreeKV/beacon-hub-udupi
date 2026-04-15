"use client";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { Newspaper, Calendar, Landmark } from "lucide-react";

const navItems = [
  { label: "news", path: "/", icon: Newspaper },
  { label: "events", path: "/events", icon: Calendar },
  { label: "government", path: "/government", icon: Landmark },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useApp();

  const isActive = (path: string) => {
    if (path === "/" ) return pathname === "/" || pathname.startsWith("/news");
    return pathname.startsWith(path);
  };

  return (
    <nav className="hidden" aria-hidden="true">
      {navItems.map(({ label, path, icon: Icon }) => (
        <button
          key={path}
          onClick={() => router.push(path)}
          className={`flex-1 md:flex-none flex flex-col md:flex-row items-center justify-center md:justify-start py-2.5 md:py-3 md:px-4 gap-1 md:gap-2 text-xs md:text-sm font-medium transition-colors cursor-pointer border-none bg-transparent md:w-full ${isActive(path) ? "text-primary" : "text-gray-400 hover:text-gray-600"}`}
        >
          <Icon size={22} />
          <span>{t(label)}</span>
        </button>
      ))}
    </nav>
  );
}