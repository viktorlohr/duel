import { cardConfig } from "../game-config";
import type { CardId } from "../types";
import { CardCard } from "./card-card";

export type CardsForSaleSectionProps = {
  cardsForSale: CardId[];
};

export default function CardsForSaleSection({
  cardsForSale,
}: CardsForSaleSectionProps) {
  return (
    <div>
      {cardsForSale.map((cardId) => (
        <li>
          <CardCard card={cardConfig[cardId]} />
        </li>
      ))}
    </div>
  );
}
