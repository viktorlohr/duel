import type { AbilityId, Card } from "../types";

export type CardCardProps = {
  card: Card;
};

export function CardCard({ card }: CardCardProps) {
  const costKeys = Object.keys(card.cost) as ("coins" | AbilityId)[];

  return (
    <div>
      <h3>Cost: </h3>
      <ul>
        {costKeys.map((_key) => {
          const val = card.cost[_key];

          if (val === 0) return <></>;

          return (
            <li>
              {_key}: {val}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
