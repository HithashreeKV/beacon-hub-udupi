"use client";
import { useState } from "react";
import {
  User, Mail, Phone, Pencil, Bookmark, Tag, Bell,
  Send, FileText, AlertCircle, ChevronDown, ChevronUp,
  Users, Megaphone, Info, Scale, LogOut, Trash2, Phone as PhoneIcon,
  MessageCircle,
  FileQuestion,
  CircleQuestionMark,
  Globe
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import EditProfileModal from "@/components/modals/EditProfileModal";
import { useRouter } from "next/navigation";

const submissions = [
  { title: "Udupi Temple Festival Coverage", date: "2026-03-28", status: "Approved", statusColor: "text-green-600 bg-green-50" },
  { title: "Road Repair Request – Manipal", date: "2026-03-30", status: "Under Review", statusColor: "text-amber-600 bg-amber-50" },
  { title: "Beach Cleanup Drive Report", date: "2026-04-01", status: "Rejected", statusColor: "text-red-600 bg-red-50" },
];

const reporters = ["Udupi Taluk", "Kundapura", "Karkala", "Brahmavara", "Kaup", "Byndoor"];



type Section = "activity" | "contribute" | "submissions" | "reporters" | "business" | "info" | "legal" | null;

export default function ProfileView() {
  const { profile, t } = useApp();
  const router = useRouter();
  const [editOpen, setEditOpen] = useState(false);
  const [openSection, setOpenSection] = useState<Section>(null);

  const toggle = (s: Section) => setOpenSection((p) => (p === s ? null : s));

  const AccordionItem = ({
    id, icon: Icon, label, color, children,
  }: { id: Section; icon: any; label: string; color?: string; children: React.ReactNode }) => (
    <div className={`w-full bg-white rounded-xl shadow-sm overflow-hidden mb-3 ${openSection === id ? "ring-1 ring-primary/20" : ""}`}>
      <button
        className={`w-full px-6 md:px-8 py-5 md:py-6 flex items-center gap-3 text-left ${color ?? "text-gray-700"}`}
        onClick={() => toggle(id)}
      >
        <Icon size={18} className={color ?? "text-gray-500"} />
        <span className={`flex-1 text-sm md:text-base font-semibold ${color ?? ""}`}>{label}</span>
        {openSection === id ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
      </button>
      {openSection === id && <div className="border-t border-gray-100">{children}</div>}
    </div>
  );

  // const SubItem = ({ icon: Icon, label }: { icon: any; label: string }) => (
  //   <div className="w-full flex items-center gap-3 px-6 md:px-8 py-4 md:py-5 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0">
  //     <Icon size={15} className="text-gray-400" />
  //     <span className="text-sm md:text-base text-gray-700">{label}</span>
  //   </div>
  // );

  const SubItem = ({ icon: Icon, label, onClick }: any) => (
  <div
    onClick={onClick}
    className="w-full flex items-center gap-3 px-6 md:px-8 py-4 md:py-5 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0"
  >
    <Icon size={15} className="text-gray-400" />
    <span className="text-sm md:text-base text-gray-700">{label}</span>
  </div>
);

  return (
    <>
      {editOpen && <EditProfileModal onClose={() => setEditOpen(false)} />}

      
      <div className="p-4 md:p-8 w-full max-w-7xl mx-auto">

        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-sm px-6 md:px-12 py-8 mb-4 relative w-full">
          <button className="absolute top-4 right-4 text-primary hover:text-primary-dark" onClick={() => setEditOpen(true)}>
            <Pencil size={16} />
          </button>
          <div className="flex items-center gap-2 mb-1.5">
            <User size={16} className="text-gray-400" />
            <span className="text-sm md:text-base font-semibold">{profile.name}</span>
          </div>
          <div className="flex items-center gap-2 mb-1.5">
            <Mail size={16} className="text-gray-400" />
            <span className="text-sm md:text-base text-gray-500">{profile.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={16} className="text-gray-400" />
            <span className="text-sm md:text-base text-gray-500">{profile.phone}</span>
          </div>
        </div>

        {/* Activity
        <AccordionItem id="activity" icon={Bookmark} label={t("yourActivity")}>
          <SubItem icon={Bookmark} label={t("savedNews")} />
          <SubItem icon={Tag} label={t("followTopics")} />
          <SubItem icon={Bell} label={t("notificationSettings")} />
        </AccordionItem> */}

        {/* Contribute */}
        <AccordionItem id="contribute" icon={Send} label={t("contribute")} color="text-primary">
          <SubItem icon={FileText} label={t("submitNews")} />
          <SubItem icon={FileText} label={t("submitEvent")} />
          <SubItem icon={AlertCircle} label={t("reportCivic")} />
        </AccordionItem>


        {/* Business */}
        <AccordionItem id="business" icon={Megaphone} label={t("Advertise With Us")}>
          <SubItem icon={Mail} label={t("Contact Support")} />
        </AccordionItem>

        {/* Info */}
        <AccordionItem id="info" icon={Info} label={t("info")}>
          <SubItem icon={Info} label={t("about")} onClick={() => router.push("/about")} />
          <SubItem icon={CircleQuestionMark} label={t("Contact Support")} />
          <SubItem icon={Globe} label={t("Website")} />
        </AccordionItem>

        {/* Legal */}
        <AccordionItem id="legal" icon={Scale} label={t("legal")}>
          <SubItem icon={Scale} label={t("privacy")} onClick={() => router.push("/legal/privacyPolicy")} />
          <SubItem icon={FileText} label={t("terms")} />
        </AccordionItem>

        <p className="text-center text-xs text-gray-400 my-3">© 2025 Wami Media · Sakath Udupi</p>

        {/* Logout / Delete */}
        <div className="flex gap-3 pb-4">
          <button className="flex-1 flex items-center justify-center gap-2 py-4 md:py-5 border border-gray-200 rounded-xl text-sm md:text-base font-semibold text-gray-700 hover:bg-gray-50 transition-colors bg-white">
            <LogOut size={18} /> {t("logout")}
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-4 md:py-5 rounded-xl text-sm md:text-base font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors">
            <Trash2 size={18} /> {t("deleteAccount")}
          </button>
        </div>

      </div>
    </>
  );
}