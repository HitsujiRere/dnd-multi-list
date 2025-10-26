"use client";

import { PlusIcon, ShuffleIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Item } from "@/types/item";
import { shuffle } from "@/utils/shuffle";
import { ListItem } from "./ListItem";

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
            setItems((items) =>
              shuffle(items, (x, y) => [
                { id: y.id, team: x.team, point: y.point },
                { id: x.id, team: y.team, point: x.point },
              ]),
            )
          }
        >
          <ShuffleIcon />
          全体シャッフル
        </Button>
      </div>

      <div
        className="grid grid-flow-dense gap-8"
        style={{ gridTemplateColumns: `repeat(${teamCount}, minmax(0, 1fr))` }}
      >
        {teams.map((team) => (
          <div key={team} className="grid justify-center">
            <div className="font-bold">チーム{team}</div>
          </div>
        ))}
        {items.map((item) => (
          <div key={item.id} style={{ gridColumnStart: item.team + 1 }}>
            <ListItem item={item} />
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
                  { id: nextId, team, point: Math.floor(Math.random() * 100) },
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
    </div>
  );
};
