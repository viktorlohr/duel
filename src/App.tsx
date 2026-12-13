import { createContext, type Dispatch, useReducer } from "react";
import CardsForSaleSection from "./components/cards-for-sale-section";
import type { GameAction, GameError, GameState } from "./types";
import { reduceGamestate } from "./pure-logic/reduce-game-state";
import { gameConfig, initialGameState } from "./game-config";
import { removeNullish } from "./utils";

export type UiState = {
  state: GameState;
  error: GameError | undefined;
};

export type UiReducer = (uiState: UiState, action: GameAction) => UiState;

export const DispatchContext = createContext<Dispatch<GameAction>>(() => {});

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
  const currPlayer = state.players[state.currPlayerId];

  return (
    <DispatchContext value={dispatch}>
      <h1>Current Player: {state.currPlayerId}</h1>
      <div>{JSON.stringify(removeNullish(currPlayer), null, 2)}</div>
      <h1>Cards for sale:</h1>
      <CardsForSaleSection cardsForSale={state.cardsForSale} />
      <h1>Granted actions:</h1>
      <ul>
        {currPlayer.actionGrants.map((grant) => (
          <li>{JSON.stringify(removeNullish(grant))}</li>
        ))}
      </ul>
    </DispatchContext>
  );
}
