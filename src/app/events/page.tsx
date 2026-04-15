import Header from "@/components/layout/Header";
import EventsList from "@/components/events/EventsList";

export default function EventsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f0f4f3]">
      <Header />
      <main className="flex-1 overflow-y-auto max-w-6xl mx-auto px-4 md:px-8 py-4">
        <EventsList />
      </main>
    </div>
  );
}