"use client";
import { useState } from "react";
import { X } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function EditProfileModal({ onClose }: { onClose: () => void }) {
  const { profile, setProfile, t } = useApp();
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);

  const handleSave = () => {
    setProfile({ ...profile, name, phone });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center px-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative bg-white rounded-2xl p-6 w-full max-w-sm z-10" onClick={(e) => e.stopPropagation()}>
        <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600" onClick={onClose}>
          <X size={18} />
        </button>
        <h2 className="text-lg font-bold mb-5">{t("editDetails")}</h2>
        <div className="mb-4">
          <label className="block text-sm text-primary font-medium mb-1.5">{t("fullName")}</label>
          <input
            className="w-full border-2 border-primary rounded-xl px-4 py-3 text-sm font-medium outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-6">
          <label className="block text-sm text-gray-500 font-medium mb-1.5">{t("phone")}</label>
          <input
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary transition-colors"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="flex gap-3 justify-end">
          <button className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold hover:bg-gray-50 transition-colors" onClick={onClose}>
            {t("cancel")}
          </button>
          <button className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors" onClick={handleSave}>
            {t("save")}
          </button>
        </div>
      </div>
    </div>
  );
}