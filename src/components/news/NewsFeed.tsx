"use client";
import { useApp } from "@/context/AppContext";
import { newsItems, typeColorMap } from "@/data/news";
import { MapPin, Play, Share2 } from "lucide-react";
import Image from "next/image";

export default function NewsFeed() {
  const { t } = useApp();

  return (
    <div className="max-w-2xl mx-auto">
      {newsItems.map((item, i) => (
        <div key={item.id}>
          <article className="bg-white border-b border-gray-100">
            {/* Hero Image */}
            <div className="relative w-full h-52 md:h-64 lg:h-80">
              <Image src={item.image} alt={item.title} fill className="object-cover" />
              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                <span className={`text-white text-xs font-semibold px-2.5 py-1 rounded-full ${typeColorMap[item.type] ?? "bg-gray-500"}`}>
                  {item.type}
                </span>
                <span className="flex items-center gap-1 text-white text-xs font-medium">
                  <MapPin size={11} />
                  {item.location}
                </span>
              </div>
            </div>
            {/* Body */}
            <div className="px-4 md:px-6 pt-3.5 pb-2">
              <h2 className="text-lg md:text-xl font-bold leading-snug mb-1.5">{item.title}</h2>
              <p className="text-sm md:text-base text-primary font-medium mb-2.5 leading-snug">{item.subtitle}</p>
              <p className="text-sm md:text-base text-gray-500 leading-relaxed mb-3">{item.content}</p>
              {item.hasVideo && (
                <button className="flex items-center gap-1.5 text-primary text-sm font-semibold mb-3">
                  <Play size={14} />
                  {t("watchVideo")}
                </button>
              )}
            </div>
            {/* Footer */}
            <div className="px-4 md:px-6 pb-3 flex items-end justify-between border-t border-gray-50 pt-2.5">
              <div>
                <p className="text-xs font-semibold text-gray-800">{item.author}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-xs text-gray-400">
                  ↑ {t("swipeUp")}
                </span>
                <button className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors">
                  <Share2 size={14} />
                </button>
              </div>
            </div>
          </article>
          {/* Insert sponsored after 3rd item */}
          {i === 3 && (
            <div className="bg-white border-b border-gray-100 px-4 md:px-6 py-3.5">
              <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-2">Sponsored</p>
              <div className="flex gap-3 items-center">
                <div className="w-18 h-14 rounded-lg bg-amber-100 flex items-center justify-center text-2xl flex-shrink-0">🌶️</div>
                <div>
                  <h3 className="text-sm font-semibold">{"Udupi's Finest Organic Spices – Order Online"}</h3>
                  <p className="text-xs text-gray-500 mt-1 mb-2">Farm-fresh spices from the heart of Malnad. Free delivery across Udupi district.</p>
                  <button className="text-xs font-semibold border border-primary text-primary px-3 py-1 rounded-full hover:bg-primary-light transition-colors">Learn More</button>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}