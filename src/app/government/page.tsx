

import Header from "@/components/layout/Header";
import GovernmentDirectory from "@/components/government/GovernmentDirectory";

type Props = {
  params: {
    tab: string;
  };
};

export default function GovernmentTabPage({ params }: Props) {
  const validTabs = ["services", "helplines", "officials"];

  const tab = validTabs.includes(params.tab)
    ? (params.tab as "services" | "helplines" | "officials")
    : "services";

  return (
    <div className="flex flex-col min-h-screen bg-[#f0f4f3]">
      <Header />
      <main className="flex-1 overflow-y-auto max-w-6xl mx-auto px-4 md:px-8 py-4">
        <GovernmentDirectory defaultTab={tab} />
      </main>
    </div>
  );
}