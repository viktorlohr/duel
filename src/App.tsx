import { useReducer } from "react";
import CardsForSaleSection from "./components/cards-for-sale-section";
import type { GameAction, GameState } from "./types";
import { reduceGamestate } from "./pure-logic/reduce-game-state";

export default function App() {
  const [gameState, dispatch] = useReducer(
    (prevState: GameState, action: GameAction) => reduceGamestate(prevState, action),
  );

  return (
    <div>
      <h1>
        <CardsForSaleSection cardsForSale={} />
      </h1>
    </div>
  );
}
