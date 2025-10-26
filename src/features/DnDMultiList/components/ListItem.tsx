import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { cn } from "@/lib/utils";
import type { Item } from "@/types/item";
import { FlippedItem } from "./FlippedItem";
import { ListItemView } from "./ListItemView";

export type ListItemProps = {
  item: Item;
  disabledFlip: boolean;
};

export const ListItem = ({ item, disabledFlip }: ListItemProps) => {
  const {
    isDragging,
    setActivatorNodeRef,
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: item.id });

  return (
    <FlippedItem flipId={item.id} disabled={disabledFlip}>
      <div
        ref={setNodeRef}
        className={cn({
          "opacity-30": isDragging,
        })}
        style={{
          transform: CSS.Transform.toString(transform),
          transition,
        }}
      >
        <ListItemView
          item={item}
          handlerProps={{
            ref: setActivatorNodeRef,
            attributes,
            listeners,
          }}
        />
      </div>
    </FlippedItem>
  );
};
