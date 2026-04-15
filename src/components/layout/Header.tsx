"use client";
import { useState, useRef, useEffect } from "react";
import { Globe, MapPin, ChevronDown, User, Newspaper, Calendar, Landmark } from "lucide-react";
import { useApp } from "@/context/AppContext";
import DistrictModal from "@/components/modals/DistrictModal";
import { useRouter, usePathname } from "next/navigation";

export default function Header() {
  const { language, setLanguage, district, t } = useApp();
  const [langOpen, setLangOpen] = useState(false);
  const [districtOpen, setDistrictOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const isProfile = pathname === "/profile";
  const navItems = [
    { label: "news", path: "/", icon: Newspaper },
    { label: "events", path: "/events", icon: Calendar },
    { label: "government", path: "/government", icon: Landmark },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="px-5 md:px-8 py-3 flex items-center justify-between relative">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">{t("siteTitle")}</h1>
            <button
              className="flex items-center gap-1 text-xs md:text-sm text-gray-500 mt-0.5 hover:text-primary transition-colors"
              onClick={() => setDistrictOpen(true)}
            >
            <MapPin size={12} className="text-primary" />
            <span className="underline decoration-dotted">{district}</span>
            <ChevronDown size={12} />
          </button>
        </div>
        <div className="absolute left-1/2 transform -translate-x-1/2 top-1/2 -translate-y-1/2">
          <img
            src="/images/wami-logo.png"
            alt="Wami Media logo"
            className="h-18 md:h-20 object-contain"
          />
        </div>
        <div className="flex items-center gap-2.5">
          {/* Language Toggle */}
          <div className="relative" ref={langRef}>
            <button
              className="flex items-center gap-1.5 border border-gray-200 rounded-full px-3 py-1.5 text-sm font-semibold cursor-pointer bg-white hover:bg-gray-50 transition-colors"
              onClick={() => setLangOpen((o) => !o)}
            >
              <Globe size={14} className="text-primary" />
              {language === "en" ? "EN" : "ಕನ್ನಡ"}
            </button>
            {langOpen && (
              <div className="absolute top-[calc(100%+6px)] right-0 bg-white rounded-xl shadow-lg border border-gray-100 min-w-[130px] overflow-hidden z-50">
                <div
                  className={`px-4 py-2.5 text-sm cursor-pointer flex items-center gap-2 hover:bg-primary-light hover:text-primary transition-colors ${language === "en" ? "bg-primary-light text-primary font-semibold" : ""}`}
                  onClick={() => { setLanguage("en"); setLangOpen(false); }}
                >
                  {language === "en" && <span className="w-2 h-2 rounded-full bg-primary inline-block" />}
                  English
                </div>
                <div
                  className={`px-4 py-2.5 text-sm cursor-pointer flex items-center gap-2 hover:bg-primary-light hover:text-primary transition-colors ${language === "kn" ? "bg-primary-light text-primary font-semibold" : ""}`}
                  onClick={() => { setLanguage("kn"); setLangOpen(false); }}
                >
                  {language === "kn" && <span className="w-2 h-2 rounded-full bg-primary inline-block" />}
                  ಕನ್ನಡ
                </div>
              </div>
            )}
          </div>
          {/* Profile Button */}
          <button
            className={`w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${isProfile ? "bg-primary text-white border-primary" : "bg-gray-100 border-gray-200 text-gray-500 hover:bg-gray-200"}`}
            onClick={() => router.push(isProfile ? "/" : "/profile")}
          >
            <User size={18} />
          </button>
        </div>
      </div>
      <nav className="border-t border-gray-100 bg-white">
          <div className="max-w-6xl mx-auto px-5 md:px-8 py-2 flex gap-2 md:gap-3 justify-center">
            {navItems.map(({ label, path, icon: Icon }) => (
              <button
                key={path}
                onClick={() => router.push(path)}
                className={`rounded-md px-3 py-1.5 text-sm font-semibold transition flex items-center gap-2 ${pathname === path ? "text-primary bg-primary/10" : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
              >
                <Icon size={16} />
                {t(label)}
              </button>
            ))}
          </div>
        </nav>
      </header>
      {districtOpen && <DistrictModal onClose={() => setDistrictOpen(false)} />}
    </>
  );
}