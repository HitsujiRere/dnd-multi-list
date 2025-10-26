import type {
  DraggableAttributes,
  DraggableSyntheticListeners,
} from "@dnd-kit/core";
import { GripVerticalIcon } from "lucide-react";
import type { Item } from "@/types/item";

export type ListItemProps = {
  item: Item;
  handlerProps?: {
    ref: (element: HTMLElement | null) => void;
    attributes: DraggableAttributes;
    listeners: DraggableSyntheticListeners;
  };
};

export const ListItemView = ({ item, handlerProps }: ListItemProps) => {
  return (
    <div className="flex gap-2 rounded border-2 border-border bg-background p-2">
      <button
        type="button"
        ref={handlerProps?.ref}
        className={handlerProps ? "cursor-grabbing" : "cursor-grab"}
        {...handlerProps?.attributes}
        {...handlerProps?.listeners}
      >
        <GripVerticalIcon />
      </button>

      <div className="wrap-break-word">{JSON.stringify(item)}</div>
    </div>
  );
};
