import type { ReactNode } from "react";
import type { Card, CostKey } from "../types";
import { Flame, HandCoins, HatGlasses, Shield } from "lucide-react";

export type CardCardProps = {
  card: Card;
};

const abilitySymbols: Record<CostKey, ReactNode> = {
  coins: <HandCoins />,
  a1: <Shield />,
  a2: <HatGlasses />,
  a3: <Flame />,
};

export function CardCard({ card }: CardCardProps) {
  return (
    <div className="flex flex-col shadow-2xl gap-1 rounded-2xl p-5">
      <div>
        <h3 className="text-secondary">Costs</h3>
        <ul className="flex flex-row gap-2">
          {Object.entries(card.cost).map(([costKey, val]) =>
            Array.from({ length: val }).map(() => (
              <li>{abilitySymbols[costKey as CostKey]}</li>
            )),
          )}
        </ul>
      </div>
      <div>
        <h3 className="text-secondary">Grants </h3>
        <ul>
          {card.grants.map((grant) => (
            <li>{JSON.stringify(grant, null, 2)}</li>
          ))}
        </ul>
      </div>
      <button>Purchase</button>
    </div>
  );
}
