"use client";
import { useState } from "react";
import { FileText, Phone, Navigation, Mail, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useApp } from "@/context/AppContext";
import { servicesData, helplineData, officialsData, badgeColorMap } from "@/data/government";
import SourcesSheet from "@/components/modals/SourcesSheet";
import { useRef } from "react";
import { useRouter } from "next/navigation";

type MainTab = "services" | "helplines" | "officials";

export default function GovernmentDirectory({ defaultTab }: { defaultTab: MainTab }) {
  const { t } = useApp();
  const router = useRouter();
  const [mainTab, setMainTab] = useState<MainTab>(defaultTab);
  const [serviceTab, setServiceTab] = useState("civicAdmin");
  const [helplineTab, setHelplineTab] = useState("police");
  const [officialTab, setOfficialTab] = useState("districtAdmin");
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const subtabRef = useRef<HTMLDivElement>(null);

  const handleTabChange = (tab: MainTab) => {
    setMainTab(tab);
    router.push(`/government/${tab}`); 
  };

  const scroll = (dir: "left" | "right") => {
    subtabRef.current?.scrollBy({ left: dir === "left" ? -100 : 100, behavior: "smooth" });
  };

  const serviceItems = servicesData[serviceTab as keyof typeof servicesData] ?? [];
  const helplineItems = helplineData[helplineTab as keyof typeof helplineData] ?? [];
  const officialItems = officialsData[officialTab as keyof typeof officialsData] ?? [];

  return (
    <>
      {sourcesOpen && <SourcesSheet onClose={() => setSourcesOpen(false)} />}
      <div className="max-w-2xl mx-auto">
        <div className="px-4 md:px-6 pt-5 pb-3 flex items-start justify-between">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">{t("govtTitle")}</h2>
            <p className="text-xs text-gray-400 mt-0.5">{t("lastUpdated")}</p>
          </div>
        <button
          className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-500 bg-white font-medium hover:bg-gray-50 transition-colors"
          onClick={() => setSourcesOpen(true)}
        >
          <FileText size={13} />
          {t("sources")}
        </button>
      </div>

      {/* Main Tabs */}
      <div className="flex gap-0 bg-gray-100 mx-4 md:mx-6 mb-4 rounded-xl p-1 border border-gray-200">
        {(["services", "helplines", "officials"] as MainTab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabChange(tab)}
            className={`flex-1 py-2.5 md:py-3 text-xs md:text-sm font-medium rounded-lg transition-all capitalize ${mainTab === tab ? "bg-white text-gray-900 font-semibold shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
          >
            {t(tab)}
          </button>
        ))}
      </div>

      {/* Subtabs with scroll */}
      <div className="relative flex items-center mb-1">
        <button className="absolute left-0 z-10 ml-2 md:ml-4 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm" onClick={() => scroll("left")}>
          <ChevronLeft size={12} />
        </button>
        <div ref={subtabRef} className="flex gap-2 px-10 md:px-12 pb-4 overflow-x-auto no-scrollbar">
          {mainTab === "services" && (
            [["civicAdmin","Civic Administration"],["health","Health"],["revenue","Revenue"],["transport","Transport"]].map(([key,label]) => (
              <button key={key} onClick={() => setServiceTab(key)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium whitespace-nowrap border transition-all ${serviceTab === key ? "bg-primary text-white border-primary" : "bg-white text-gray-700 border-gray-200 hover:border-primary"}`}>
                {label}
              </button>
            ))
          )}
          {mainTab === "helplines" && (
            [["police","Police"],["electricity","Electricity"],["fire","Fire"],["coastal","Coastal & Fisheries"]].map(([key,label]) => (
              <button key={key} onClick={() => setHelplineTab(key)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium whitespace-nowrap border transition-all ${helplineTab === key ? "bg-primary text-white border-primary" : "bg-white text-gray-700 border-gray-200 hover:border-primary"}`}>
                {label}
              </button>
            ))
          )}
          {mainTab === "officials" && (
            [["districtAdmin","District Administration"],["police","Police"],["revenue","Revenue"],["legislature","Legislature"],["judiciary","Judiciary"],["ruralDev","Rural Development/ZP"]].map(([key,label]) => (
              <button key={key} onClick={() => setOfficialTab(key)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium whitespace-nowrap border transition-all ${officialTab === key ? "bg-primary text-white border-primary" : "bg-white text-gray-700 border-gray-200 hover:border-primary"}`}>
                {label}
              </button>
            ))
          )}
        </div>
        <button className="absolute right-0 z-10 mr-2 md:mr-4 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm" onClick={() => scroll("right")}>
          <ChevronRight size={12} />
        </button>
      </div>

      {/* Count */}
      <p className="px-4 md:px-6 pb-3 text-xs text-gray-500 font-medium">
        {mainTab === "services" && `${serviceItems.length} ${t("servicesCount")}`}
        {mainTab === "helplines" && `${helplineItems.length} ${t("helplinesCount")}`}
        {mainTab === "officials" && `${officialItems.length} ${t("officialsCount")}`}
      </p>

      {/* Services */}
      {mainTab === "services" && serviceItems.map((item) => (
        <div key={item.id} className="bg-white mx-4 md:mx-6 mb-2.5 rounded-xl shadow-sm overflow-hidden">
          <div className="flex gap-3 p-3 md:p-4">
            <div className="relative w-18 h-16 md:w-24 md:h-20 rounded-lg overflow-hidden flex-shrink-0">
              <Image src={item.image} alt={item.name} fill className="object-cover" />
            </div>
            <div className="flex-1">
              <span className="inline-block text-white text-[10px] font-bold px-2 py-0.5 rounded-full mb-1.5"
                style={{ backgroundColor: badgeColorMap[item.badge] ?? "#6b7280" }}>
                {item.badge}
              </span>
              <h3 className="text-sm md:text-base font-bold mb-1">{item.name}</h3>
              <div className="flex items-start gap-1 text-xs md:text-sm text-gray-400 mb-0.5">
                <MapPin size={10} className="text-primary mt-0.5 flex-shrink-0" /> {item.address}
              </div>
              <div className="flex items-center gap-1 text-xs md:text-sm text-gray-400">
                <span className="text-primary">⏰</span> {item.hours}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 border-t border-gray-100">
            <a href="tel:" className="flex items-center justify-center gap-1.5 py-2.5 text-xs md:text-sm font-medium text-primary border-r border-gray-100 hover:bg-primary-light transition-colors">
              <Phone size={13} /> {t("call")}
            </a>
            <a href={item.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 py-2.5 text-xs md:text-sm font-medium text-primary hover:bg-primary-light transition-colors">
              <Navigation size={13} /> {t("directions")}
            </a>
          </div>
        </div>
      ))}

      {/* Helplines */}
      {mainTab === "helplines" && helplineItems.map((item) => (
        <a key={item.id} href={`tel:${item.number}`}
          className="bg-white mx-4 md:mx-6 mb-2.5 rounded-xl shadow-sm px-4 md:px-6 py-3.5 flex items-center gap-3 hover:bg-gray-50 transition-colors">
          <div className="w-11 h-11 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
            <Phone size={18} className="text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm md:text-base font-semibold">{item.name}</p>
            <p className="text-xs text-gray-400 mt-0.5">{item.sub}</p>
          </div>
          <span className="text-sm md:text-base font-bold text-primary">{item.number}</span>
        </a>
      ))}

      {/* Officials */}
      {mainTab === "officials" && officialItems.map((item) => (
        <div key={item.id} className="bg-white mx-4 md:mx-6 mb-2.5 rounded-xl shadow-sm overflow-hidden">
          <div className="flex gap-3 p-3.5 md:p-4">
            <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
              <span className="text-primary text-lg">🏛</span>
            </div>
            <div>
              <p className="text-sm md:text-base font-bold">{item.name}</p>
              <p className="text-xs md:text-sm text-gray-500 mt-0.5">{item.role}</p>
              <p className="text-xs md:text-sm text-gray-400">{item.dept}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3.5 md:px-4 pb-3 text-xs md:text-sm text-gray-400">
            <MapPin size={12} className="text-primary" /> {item.address}
          </div>
          <div className="grid grid-cols-2 border-t border-gray-100">
            <a href="tel:" className="flex items-center justify-center gap-1.5 py-2.5 md:py-3 text-xs md:text-sm font-semibold text-white bg-primary hover:bg-primary-dark transition-colors rounded-bl-xl">
              <Phone size={13} /> {t("call")}
            </a>
            <a href={`mailto:${item.email}`} className="flex items-center justify-center gap-1.5 py-2.5 md:py-3 text-xs md:text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors rounded-br-xl">
              <Mail size={13} /> {t("email")}
            </a>
          </div>
        </div>
      ))}
      </div>
    </>
  );
}