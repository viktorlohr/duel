import { Circle } from "lucide-react";
import type { Player } from "../types";

export type BonusPointBarProps = {
  player: Player;
};

export default function BonusPointBar({ player }: BonusPointBarProps) {
  return (
    <div
      className={`rounded-4xl min-h-12 grid grid-cols-12 p-1 gap-1 ${player.playerId === "p1" ? "bg-black text-white" : "bg-white text-black"}`}
    >
      {Array.from({ length: player.bonusPoints }).map(() => (
        <span className="rounded-full justify-self-center shadow-xl p-2  bg-sky-600 text-white flex justify-center items-center">
          <Circle />
        </span>
      ))}
    </div>
  );
}
