import { playerSymbols } from "../App";
import { ABILITY_IDS, type Player } from "../types";
import { COST_SYMBOLS } from "./constants";

export type PlayerDashboardProps = {
  player: Player;
};

export function PlayerDashboard({ player }: PlayerDashboardProps) {
  return (
    <div
      className={`rounded shadow p-2 flex flex-col gap-5 ${player.playerId === "p1" ? "bg-black text-white" : "bg-white"}`}
    >
      <h1 className="text-xl mb-1 flex self-center">
        {playerSymbols[player.playerId]}
      </h1>
      <div className="flex gap-2 flex-wrap ">
        {Array.from({ length: player.coins }).map(() => COST_SYMBOLS.coins)}
      </div>
      <div className="flex gap-2 flex-wrap">
        {ABILITY_IDS.map((id) =>
          Array.from({ length: player.abilities[id] }).map(
            () => COST_SYMBOLS[id],
          ),
        )}
      </div>
      <div className="flex gap-2 flex-wrap"></div>
      {/* <div>{JSON.stringify(player, null, 2)}</div> */}
    </div>
  );
}
