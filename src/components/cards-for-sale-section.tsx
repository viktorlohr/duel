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
    <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-3 ">
      {cardsForSale.map((cardId) => (
        <li>
          <CardCard card={cardConfig[cardId]} />
        </li>
      ))}
    </div>
  );
}
