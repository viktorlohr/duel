import { playerSymbols } from "../App";
import { ABILITY_IDS, type Player } from "../types";
import { COST_SYMBOLS } from "./constants";
import GrantDisplay from "./grant-display";

export type PlayerDashboardProps = {
  player: Player;
};

export function PlayerDashboard({ player }: PlayerDashboardProps) {
  return (
    <div
      className={`rounded shadow p-2 flex flex-col  ${player.playerId === "p1" ? "bg-black text-white" : "bg-white"}`}
    >
      <h1 className="text-xl mb-1 flex self-center">
        {playerSymbols[player.playerId]}
      </h1>
      <h2 className="text-secondary mt-0 mb-1">Coins</h2>
      <div className="flex gap-2 flex-wrap min-h-10 ">
        {Array.from({ length: player.coins }).map(() => COST_SYMBOLS.coins)}
      </div>
      <h2 className="text-secondary mt-0 mb-1">Abilities</h2>
      <div className="flex gap-2 flex-wrap min-h-10">
        {ABILITY_IDS.map((id) =>
          Array.from({ length: player.abilities[id] }).map(
            () => COST_SYMBOLS[id],
          ),
        )}
      </div>
      <h2 className="text-secondary mt-0 mb-1">Is granted to perform</h2>
      <div className="flex flex-col items-center min-h-10">
        {player.actionGrants.map((grant) => (
          <GrantDisplay grant={grant} />
        ))}
      </div>
      {/* <div>{JSON.stringify(player, null, 2)}</div> */}
    </div>
  );
}
