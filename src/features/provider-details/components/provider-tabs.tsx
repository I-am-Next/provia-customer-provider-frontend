"use client";

export type ProviderProfileTab =
  | "overview"
  | "services"
  | "portfolio"
  | "reviews";

type Props = {
  activeTab: ProviderProfileTab;
  onTabChange: (tab: ProviderProfileTab) => void;
};

const tabs: { id: ProviderProfileTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "reviews", label: "Reviews" },
];

export default function ProviderTabs({ activeTab, onTabChange }: Props) {
  return (
    <nav className="sticky top-0 z-20 border-b border-[#174735] bg-[#061E17]/95 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex gap-6 overflow-x-auto scrollbar-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`relative shrink-0 py-4 text-xs font-semibold transition ${
              activeTab === tab.id
                ? "text-[#20D99B]"
                : "text-[#91AA9B] hover:text-white"
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#20D99B] shadow-[0_0_12px_rgba(32,217,155,0.5)]" />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}
