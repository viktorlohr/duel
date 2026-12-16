import type { Card, CostKey } from "../types";
import { useUiState } from "../App";
import { makeBuyCardAction } from "../factories";
import { COST_SYMBOLS } from "./constants";
import GrantDisplay from "./grant-display";

export type CardCardProps = {
  card: Card;
};

export function CardCard({ card }: CardCardProps) {
  const [state, dispatch] = useUiState();

  return (
    <div className="flex flex-col shadow-2xl gap-1 rounded-2xl p-5  items-center bg-white">
      <h3 className="text-secondary self-start">Grants </h3>
      <div className="flex flex-col gap-1">
        {card.grants.map((grant) => (
          <GrantDisplay grant={grant} />
        ))}
      </div>
      <h3 className="text-secondary self-start">Costs</h3>
      <ul className="flex flex-wrap justify-center gap-1">
        {Object.entries(card.cost).map(([costKey, val]) =>
          Array.from({ length: val }).map(() => (
            <li>{COST_SYMBOLS[costKey as CostKey]}</li>
          )),
        )}
      </ul>
      <button
        onClick={() =>
          dispatch(makeBuyCardAction(card.cardId, state.currPlayerId))
        }
        className="shadow-2xl rounded-2xl p-2 bg-amber-400 text-white font-bold w-auto mt-5"
      >
        Purchase
      </button>
    </div>
  );
}
