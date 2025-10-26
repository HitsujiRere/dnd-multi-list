import type { Item } from "@/types/item";

export type ListItemProps = {
  item: Item;
};

export const ListItem = ({ item }: ListItemProps) => {
  return (
    <div className="rounded border-2 border-border p-2">
      <div className="wrap-break-word">{JSON.stringify(item)}</div>
    </div>
  );
};
