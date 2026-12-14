import { type ReactNode } from "react";
import type { ActionGrant, Card, CostKey, RegionId } from "../types";
import {
  ArrowRight,
  Flame,
  HatGlasses,
  Mountain,
  Shield,
  Sprout,
  MountainSnow,
  Sword,
  ArrowLeft,
  Coins,
  Circle,
} from "lucide-react";
import { useUiState } from "../App";

export type CardCardProps = {
  card: Card;
};

const abilitySymbols: Record<CostKey, ReactNode> = {
  coins: <Coins />,
  a1: <Shield />,
  a2: <HatGlasses />,
  a3: <Flame />,
};

const regionSymbols: Record<RegionId, ReactNode> = {
  r1: <MountainSnow />,
  r2: <Sprout />,
  r3: <Mountain />,
  // r5: <Snow />,
  // r4: <Volcano />,
};

function renderGrant(grant: ActionGrant) {
  switch (grant.kind) {
    case "grant-attack":
      return (
        <div className="flex gap-1 items-center">
          <span>{regionSymbols[grant.possibleRegions[0]]}</span>
          <span>
            <ArrowLeft />
          </span>
          <span className="flex rounded-2xl p-2 shadow-xl bg-red-600 text-white">
            {Array.from({ length: grant.attackPoints }).map(() => (
              <Sword />
            ))}
          </span>
          <span>
            <ArrowRight />
          </span>
          <span>{regionSymbols[grant.possibleRegions[1]]}</span>
        </div>
      );
    case "grant-bonus":
      return (
        <div className="flex gap-1">
          {Array.from({ length: grant.bonusPoints }).map(() => (
            <span className="rounded-full shadow-xl p-2 bg-sky-600 text-white">
              <Circle />
            </span>
          ))}
        </div>
      );
    case "grant-abilities":
      return (
        <div className="flex gap-1 ">
          {grant.abilityIds.map((abilityId) => (
            <span className="bg-slate-500 p-2 rounded text-white">
              {abilitySymbols[abilityId]}
            </span>
          ))}
        </div>
      );
    default:
      return JSON.stringify(grant);
  }
}

export function CardCard({ card }: CardCardProps) {
  const [uiState, dispatch] = useUiState();

  return (
    <div className="flex flex-col shadow-2xl gap-1 rounded-2xl p-5 w-full min-w-60 items-center">
      <h3 className="text-secondary self-start">Grants </h3>
      <div className="flex flex-col gap-1">
        {card.grants.map((grant) => renderGrant(grant))}
      </div>
      <h3 className="text-secondary self-start">Costs</h3>
      <ul className="flex flex-row gap-1">
        {Object.entries(card.cost).map(([costKey, val]) =>
          Array.from({ length: val }).map(() => (
            <li>{abilitySymbols[costKey as CostKey]}</li>
          )),
        )}
      </ul>
      <button
        onClick={() =>
          dispatch({
            kind: "buy-card",
            cardId: card.cardId,
            performedBy: uiState.state.currPlayerId,
          })
        }
        className="shadow-2xl rounded-2xl p-2 bg-yellow-400 text-white text-shadow-xs font-bold w-auto mt-5"
      >
        Purchase
      </button>
    </div>
  );
}
