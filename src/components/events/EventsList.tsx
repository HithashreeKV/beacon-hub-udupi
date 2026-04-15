"use client";
import { useApp } from "@/context/AppContext";
import { eventsData } from "@/data/events";
import { Calendar, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function EventsList() {
  const { t } = useApp();
  const router = useRouter();

  return (
    <div className="max-w-2xl mx-auto">
      <div className="px-4 md:px-6 pt-5 pb-3">
        <h2 className="text-2xl md:text-3xl font-bold">{t("eventsTitle")}</h2>
        <p className="text-sm md:text-base text-gray-500 mt-1">{t("eventsSubtitle")}</p>
      </div>
      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-4 md:px-6 pb-2">{t("upcoming")}</p>
      {eventsData.map((event) => (
        <div
          key={event.id}
          className="bg-white mx-4 md:mx-6 mb-3 rounded-xl shadow-sm overflow-hidden flex gap-3 p-3 md:p-4 cursor-pointer hover:-translate-y-0.5 transition-transform"
          onClick={() => router.push(`/events/${event.id}`)}
        >
          <div className="relative w-24 md:w-32 h-24 md:h-32 rounded-lg flex-shrink-0 overflow-hidden">
            <Image src={event.image} alt={event.title} fill className="object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm md:text-base font-bold leading-snug mb-1.5">{event.title}</h3>
            <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-700 mb-1.5">{event.type}</span>
            <div className="flex items-center gap-1 text-xs md:text-sm text-gray-500 mb-1">
              <Calendar size={12} className="text-primary flex-shrink-0" />
              <span>{event.date} • {event.time}</span>
            </div>
            <div className="flex items-center gap-1 text-xs md:text-sm text-gray-500 mb-1">
              <MapPin size={12} className="text-primary flex-shrink-0" />
              <span>{event.venue}</span>
            </div>
            <p className="text-xs md:text-sm text-gray-400 truncate">{event.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}