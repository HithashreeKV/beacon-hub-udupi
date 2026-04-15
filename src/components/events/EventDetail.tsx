"use client";
import { eventsData } from "@/data/events";
import { ArrowLeft, Share2, MapPin, Calendar, Clock, Navigation, Phone } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function EventDetail({ id }: { id: string }) {
  const event = eventsData.find((e) => e.id === id);
  const router = useRouter();
  const { t } = useApp();

  if (!event) return <div className="p-8 text-center text-gray-400">Event not found</div>;

  return (
    <div>
      <div className="relative">
        <div className="relative w-full h-72 overflow-hidden">
          <Image src={event.image} alt={event.title} fill className="object-cover" />
        </div>
        <button
          className="absolute top-3 left-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow"
          onClick={() => router.back()}
        >
          <ArrowLeft size={18} className="text-gray-800" />
        </button>
        <button className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow">
          <Share2 size={16} className="text-gray-800" />
        </button>
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span className="bg-cyan-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">{event.type}</span>
          <span className="flex items-center gap-1 text-white text-xs font-medium">
            <MapPin size={11} /> {event.location}
          </span>
        </div>
      </div>
      <div className="px-4 py-5">
        <h1 className="text-2xl font-bold mb-4 leading-snug">{event.title}</h1>
        <div className="flex flex-col gap-2 mb-5">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar size={16} className="text-primary" />
            {event.date}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock size={16} className="text-primary" />
            {event.time}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <MapPin size={16} className="text-primary" />
            {event.venue}
          </div>
        </div>
        <p className="text-sm text-gray-700 leading-relaxed mb-6">{event.description}</p>
        <div className="flex gap-3">
          <a
            href={event.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3.5 bg-primary text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors"
          >

            <Navigation size={16} />
            {t("directions")}
          </a>
          <a
            href={`tel:${event.phone}`}
            className="flex-1 py-3.5 bg-white text-gray-800 rounded-xl border border-gray-200 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
          >
            <Phone size={16} />
            {t("call")}
          </a>
        </div>
      </div>
    </div>
  );
}