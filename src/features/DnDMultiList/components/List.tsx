"use client";

import { DndContext, DragOverlay, pointerWithin } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { PlusIcon, ShuffleIcon, Trash2Icon } from "lucide-react";
import { useId, useState } from "react";
import { Flipper } from "react-flip-toolkit";
import { Button } from "@/components/ui/button";
import type { Item } from "@/types/item";
import { shuffle } from "@/utils/shuffle";
import { ListItem } from "./ListItem";
import { ListItemView } from "./ListItemView";

const defaultItems: Item[] = [
  { id: 0, team: 0, point: 10 },
  { id: 1, team: 1, point: 20 },
  { id: 2, team: 2, point: 30 },
  { id: 3, team: 0, point: 40 },
  { id: 4, team: 0, point: 50 },
  { id: 5, team: 1, point: 60 },
  { id: 6, team: 2, point: 70 },
];

export const List = () => {
  const [items, setItems] = useState(defaultItems);
  const [nextId, setNextId] = useState(7);
  const [teamCount, setTeamCount] = useState(3);
  const teams = [...Array(teamCount)].map((_, index) => index);

  const [activeItemId, setActiveItemId] = useState<number | null>(null);
  const activeItem = items.find((item) => item.id === activeItemId);

  const dndId = useId();

  const swapItemWithoutTeam = (x: Item, y: Item): [Item, Item] => [
    { id: y.id, team: x.team, point: y.point },
    { id: x.id, team: y.team, point: x.point },
  ];

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button onClick={() => setTeamCount((count) => count + 1)}>
          <PlusIcon />
          チーム追加
        </Button>
        <Button onClick={() => setTeamCount((count) => count - 1)}>
          <Trash2Icon />
          チーム削除
        </Button>
        <Button onClick={() => setItems((items) => shuffle(items))}>
          <ShuffleIcon />
          チームごとシャッフル
        </Button>
        <Button
          onClick={() =>
            setItems((items) => shuffle(items, swapItemWithoutTeam))
          }
        >
          <ShuffleIcon />
          全体シャッフル
        </Button>
      </div>

      <DndContext
        // Hydration Error対策
        id={dndId}
        collisionDetection={pointerWithin}
        onDragStart={({ active }) => {
          setActiveItemId(active.id as number);
        }}
        onDragOver={({ active, over }) => {
          if (over == null || active.id === over.id) {
            return;
          }
          const oldIndex = items.findIndex((item) => item.id === active.id);
          const newIndex = items.findIndex((item) => item.id === over.id);
          const newItems = [...items];
          [newItems[oldIndex], newItems[newIndex]] = swapItemWithoutTeam(
            newItems[oldIndex],
            newItems[newIndex],
          );
          setItems(newItems);
        }}
        onDragEnd={() => {
          // 項目を更新した瞬間はまだドラッグ中にしたいのでワンテンポ遅れてからfalseにする
          setTimeout(() => {
            setActiveItemId(null);
          });
        }}
      >
        <SortableContext items={items}>
          <Flipper flipKey={items.map((item) => item.id).join(",")}>
            <div
              className="grid grid-flow-dense gap-8"
              style={{
                gridTemplateColumns: `repeat(${teamCount}, minmax(0, 1fr))`,
              }}
            >
              {teams.map((team) => (
                <div key={team} className="grid justify-center">
                  <div className="font-bold">チーム{team}</div>
                </div>
              ))}

              {items.map((item) => (
                <div key={item.id} style={{ gridColumnStart: item.team + 1 }}>
                  <ListItem item={item} disabledFlip={!!activeItemId} />
                </div>
              ))}

              {teams.map((team) => (
                <div
                  key={team}
                  className="grid justify-center"
                  style={{ gridColumnStart: team + 1 }}
                >
                  <Button
                    variant="outline"
                    onClick={() => {
                      setItems((items) => [
                        ...items,
                        {
                          id: nextId,
                          team,
                          point: Math.floor(Math.random() * 100),
                        },
                      ]);
                      setNextId((id) => id + 1);
                    }}
                  >
                    <PlusIcon />
                    アイテム追加
                  </Button>
                </div>
              ))}
            </div>
          </Flipper>
        </SortableContext>

        <DragOverlay>
          {activeItem && <ListItemView item={activeItem} />}
        </DragOverlay>
      </DndContext>
    </div>
  );
};
