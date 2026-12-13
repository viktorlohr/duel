import type { AbilityId, Card } from "../types";

export type CardCardProps = {
  card: Card;
};

export function CardCard({ card }: CardCardProps) {
  const costKeys = Object.keys(card.cost) as ("coins" | AbilityId)[];

  return (
    <div>
      <h3>Cost </h3>
      <ul>
        {costKeys.map((_key) => {
          const val = card.cost[_key];

          return Array.from({ length: val }).map(() => <li>{_key}</li>);
        })}
      </ul>
      <h3>Grants </h3>
      <ul>
        {card.grants.map((grant) => (
          <li>{JSON.stringify(grant)}</li>
        ))}
      </ul>
    </div>
  );
}
