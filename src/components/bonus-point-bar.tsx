import { Circle } from "lucide-react";
import type { Player } from "../types";

export type BonusPointBarProps = {
  player: Player;
};

export default function BonusPointBar({ player }: BonusPointBarProps) {
  return (
    <div
      className={` place-items-center rounded-4xl  grid grid-cols-12 min-h-8 p-1 gap-1 ${player.playerId === "p1" ? "bg-black text-white" : "bg-white text-black"}`}
    >
      {Array.from({ length: player.bonusPoints }).map(() => (
        <span className="h-5 w-5 rounded-full justify-self-center shadow-xl p-1  bg-sky-600 text-white flex justify-center items-center">
          <Circle />
        </span>
      ))}
    </div>
  );
}
