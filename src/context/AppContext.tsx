"use client";
import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "kn";

interface UserProfile {
  name: string;
  email: string;
  phone: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  district: string;
  setDistrict: (d: string) => void;
  profile: UserProfile;
  setProfile: (p: UserProfile) => void;
  t: (key: string) => string;
}

const AppContext = createContext<AppContextType | null>(null);

import { translations } from "@/data/translations";

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [district, setDistrict] = useState("Udupi");
  const [profile, setProfile] = useState<UserProfile>({
    name: "Guest User",
    email: "guest@example.com",
    phone: "+91 00000 00000",
  });

  const t = (key: string): string => {
    const dict = translations[language] as Record<string, string>;
    return dict[key] ?? key;
  };

  return (
    <AppContext.Provider value={{ language, setLanguage, district, setDistrict, profile, setProfile, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}