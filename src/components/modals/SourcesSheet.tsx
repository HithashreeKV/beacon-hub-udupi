"use client";
import { ExternalLink, X } from "lucide-react";
import { useApp } from "@/context/AppContext";

const sources = [
  { name: "Government of Karnataka Official Portal", url: "https://www.karnataka.gov.in" },
  { name: "Udupi District Official Website", url: "https://udupi.nic.in" },
  { name: "Karnataka State Police", url: "https://ksp.karnataka.gov.in" },
  { name: "Karnataka Public Health Department", url: "https://karunadu.karnataka.gov.in/hfw" },
  { name: "Press Information Bureau (PIB)", url: "https://pib.gov.in" },
  { name: "India Government Portal", url: "https://www.india.gov.in" },
];

export default function SourcesSheet({ onClose }: { onClose: () => void }) {
  const { t } = useApp();
  return (
    <div className="fixed inset-0 z-[300]" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50" />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] bg-white rounded-t-2xl z-10 max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 relative">
          <button className="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center" onClick={onClose}>
            <X size={16} />
          </button>
          <h2 className="text-lg font-bold mb-1">{t("infoSources")}</h2>
          <p className="text-sm text-gray-500 mb-5">{t("infoSourcesDesc")}</p>
          {sources.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-between py-3.5 border-b border-gray-100 last:border-0 hover:bg-gray-50 -mx-2 px-2 rounded transition-colors"
            >
              <div>
                <p className="text-sm font-semibold text-gray-900">{s.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.url}</p>
              </div>
              <ExternalLink size={16} className="text-gray-300 flex-shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}