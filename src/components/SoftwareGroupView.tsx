import type { SoftwareGroup } from "@/data/categories";
import { SoftwareCard } from "./SoftwareCard";
import type { SoftwareItem } from "@/data/categories";

type Props = {
  group: SoftwareGroup;
  onAction: (item: SoftwareItem) => void;
};

export function SoftwareGroupView({ group, onAction }: Props) {
  return (
    <section className="mb-8">
      <div className="mb-4 flex items-baseline gap-3">
        <h3 className="text-xl font-bold text-white">{group.title}</h3>
        {group.subtitle && <span className="text-sm text-slate-500">{group.subtitle}</span>}
        <span className="ml-auto text-xs text-slate-500">{group.items.length} items</span>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {group.items.map((item, i) => (
          <SoftwareCard key={item.name} item={item} onAction={onAction} index={i} showReviews={group.reviews} />
        ))}
      </div>
    </section>
  );
}
