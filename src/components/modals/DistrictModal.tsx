"use client";
import { useApp } from "@/context/AppContext";
import { MapPin, Lock, X } from "lucide-react";

const districts = [
  { name: "Udupi", locked: false },
  { name: "Dakshina Kanna...", locked: true },
  { name: "Uttara Kannada", locked: true },
  { name: "Shimoga", locked: true },
  { name: "Chikmagalur", locked: true },
  { name: "Hassan", locked: true },
  { name: "Mysuru", locked: true },
  { name: "Bengaluru Urban", locked: true },
  { name: "Dharwad", locked: true },
  { name: "Belagavi", locked: true },
];

export default function DistrictModal({ onClose }: { onClose: () => void }) {
  const { district, setDistrict, t } = useApp();

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center px-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative bg-white rounded-2xl p-6 w-full max-w-sm z-10" onClick={(e) => e.stopPropagation()}>
        <button className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center text-gray-400 hover:text-gray-600" onClick={onClose}>
          <X size={18} />
        </button>
        <h2 className="text-xl font-bold mb-5">{t("chooseDistrict")}</h2>
        <div className="grid grid-cols-2 gap-3 mb-5">
          {districts.map((d) => (
            <button
              key={d.name}
              disabled={d.locked}
              onClick={() => { if (!d.locked) { setDistrict(d.name); onClose(); } }}
              className={`flex items-center gap-2 px-3 py-3 rounded-xl border text-sm font-medium transition-colors text-left ${
                district === d.name && !d.locked
                  ? "bg-primary text-white border-primary"
                  : d.locked
                  ? "bg-gray-50 text-gray-400 border-gray-100 cursor-not-allowed"
                  : "bg-white text-gray-700 border-gray-200 hover:border-primary hover:text-primary"
              }`}
            >
              <MapPin size={14} className="flex-shrink-0" />
              <span className="truncate">{d.name}</span>
              {d.locked && <Lock size={12} className="ml-auto flex-shrink-0" />}
            </button>
          ))}
        </div>
        <p className="text-xs text-center text-gray-400">{t("districtFooter")}</p>
      </div>
    </div>
  );
}