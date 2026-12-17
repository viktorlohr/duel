import type { ActionGrant, Card, CostKey } from "../types";
import { ArrowRight, Sword, ArrowLeft, Circle } from "lucide-react";
import { useUiState } from "../App";
import { makeBuyCardAction, makeSellCardAction } from "../factories";
import { COST_SYMBOLS, REGION_SYMBOLS } from "./constants";

export type CardCardProps = {
  card: Card;
};

function renderGrant(grant: ActionGrant) {
  switch (grant.kind) {
    case "grant-attack":
      return (
        <div className="flex gap-1 items-center">
          <span>{REGION_SYMBOLS[grant.possibleRegions[0]]}</span>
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
          <span>{REGION_SYMBOLS[grant.possibleRegions[1]]}</span>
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
            <span className="bg-slate-500 p-1 rounded shadow text-white">
              {COST_SYMBOLS[abilityId]}
            </span>
          ))}
        </div>
      );
    default:
      return JSON.stringify(grant);
  }
}

export function CardCard({ card }: CardCardProps) {
  const [state, dispatch] = useUiState();

  return (
    <div className="flex flex-col shadow-2xl gap-1 rounded-2xl p-5 w-full min-w-60 min-h-60 items-center">
      <h3 className="text-secondary self-start">Grants </h3>
      <div className="flex flex-col gap-1">
        {card.grants.map((grant) => renderGrant(grant))}
      </div>
      <h3 className="text-secondary self-start">Costs</h3>
      <ul className="flex flex-row gap-1">
        {Object.entries(card.cost).map(([costKey, val]) =>
          Array.from({ length: val }).map(() => (
            <li>{COST_SYMBOLS[costKey as CostKey]}</li>
          )),
        )}
      </ul>
      <div className="flex gap-2 ">
        <button
          onClick={() =>
            dispatch(makeBuyCardAction(card.cardId, state.currPlayerId))
          }
          className="shadow-2xl rounded-2xl p-2 bg-sky-400 text-white text-shadow-xs font-bold w-auto mt-5"
        >
          Purchase
        </button>
        <button
          className="shadow-2xl rounded-2xl p-2 bg-yellow-500 text-white text-shadow-xs font-bold w-auto mt-5"
          onClick={() =>
            dispatch(makeSellCardAction(card.cardId, state.currPlayerId))
          }
        >
          Sell
        </button>
      </div>
    </div>
  );
}
