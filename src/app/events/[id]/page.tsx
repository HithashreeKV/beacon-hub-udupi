import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import EventDetail from "@/components/events/EventDetail";

export default function EventDetailPage({ params }: { params: { id: string } }) {
  return (
    <>
      <Header />
      <main className="pb-20">
        <EventDetail id={params.id} />
      </main>
      <BottomNav />
    </>
  );
}