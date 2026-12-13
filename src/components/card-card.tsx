import type { AbilityId, Card } from "../types";

export type CardCardProps = {
  card: Card;
};

export function CardCard({ card }: CardCardProps) {
  const costKeys = Object.keys(card.cost) as ("coins" | AbilityId)[];

  return (
    <div className="flex flex-col shadow-2xl gap-2 rounded-2xl p-5">
      <div>
        <h3>Cost </h3>
        <ul>
          {JSON.stringify(
            Object.fromEntries(
              Object.entries(card.cost).filter(([_key, val]) => val !== 0),
            ),
            null,
            2,
          )}
        </ul>
      </div>
      <div>
        <h3>Grants </h3>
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
