import { MavItem } from "@/data/mavs";

interface DrugListItemProps {
  item: MavItem;
  isSelected: boolean;
  onClick: (item: MavItem) => void;
}

export function DrugListItem({ item, isSelected, onClick }: DrugListItemProps) {
  return (
    <button
      data-testid={`drug-item-${item.id}`}
      onClick={() => onClick(item)}
      className={`w-full text-left px-3 py-2.5 flex items-start gap-2.5 rounded-md transition-colors duration-100 group
        ${isSelected
          ? "bg-primary text-primary-foreground"
          : "hover:bg-accent text-foreground"
        }`}
    >
      {/* MAV dot */}
      <span
        className={`mt-1.5 flex-shrink-0 w-2 h-2 rounded-full ${
          isSelected ? "bg-primary-foreground/80" : "bg-red-500"
        }`}
      />
      <span className="text-sm leading-snug font-medium break-words">
        {item.nomeExibicao}
      </span>
    </button>
  );
}
