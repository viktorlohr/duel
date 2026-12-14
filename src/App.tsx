import { createContext, type Dispatch, useContext, useReducer } from "react";
import CardsForSaleSection from "./components/cards-for-sale-section";
import type { GameAction, GameError, GameState } from "./types";
import { reduceGamestate } from "./pure-logic/reduce-game-state";
import { gameConfig, initialGameState } from "./game-config";

export type UiState = {
  state: GameState;
  error: GameError | undefined;
};

export type UiReducer = (uiState: UiState, action: GameAction) => UiState;

export type UiContextType = [GameState, Dispatch<GameAction>];

export const UiContext = createContext<UiContextType | undefined>(undefined);

export const useUiState = (): UiContextType => {
  const context = useContext(UiContext);
  if (!context) {
    throw new Error("useUi must be used within a UiProvider");
  }
  return context;
};

export default function App() {
  const reduceUiState: UiReducer = (uiState, action) => {
    const result = reduceGamestate(uiState.state, action, gameConfig);

    return result.ok
      ? { state: result.value, error: undefined }
      : { ...uiState, error: result.error };
  };

  const initialUiState = { state: initialGameState, error: undefined };

  const [uiState, dispatch] = useReducer(reduceUiState, initialUiState);

  const state = uiState.state;

  return (
    <UiContext value={[uiState.state, dispatch]}>
      <h1 className="text-xl">Errors: {JSON.stringify(uiState.error)}</h1>
      <h1 className="text-xl">Current Player: {state.currPlayerId}</h1>
      <h1>Cards for sale:</h1>
      <CardsForSaleSection cardsForSale={state.cardsForSale} />
      <h1 className="text-xl">State of Player 1:</h1>
      <div>{JSON.stringify(state.players.p1, null, 2)}</div>
      <h1 className="text-xl">State of Player 2:</h1>
      <div>{JSON.stringify(state.players.p2, null, 2)}</div>
    </UiContext>
  );
}
