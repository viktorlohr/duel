import { useReducer } from "react";
import CardsForSaleSection from "./components/cards-for-sale-section";
import type { GameAction, GameError, GameState } from "./types";
import { reduceGamestate } from "./pure-logic/reduce-game-state";
import { gameConfig } from "./game-config";

export type UiState = {
  gameState: GameState;
  gameError: GameError | undefined;
};

export type UiReducer = (uiState: UiState, action: GameAction) => UiState;

export default function App() {
  const reduceReactState: UiReducer = (uiState, action) => {
    const result = reduceGamestate(uiState.gameState, action, gameConfig);

    return result.ok
      ? { gameState: result.value, gameError: undefined }
      : { ...uiState, gameError: result.error };
  };

  
  

  return (
    <div>
      <h1>
        <CardsForSaleSection cardsForSale={} />
      </h1>
    </div>
  );
}
