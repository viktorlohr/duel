import {
  createContext,
  type Dispatch,
  type ReactNode,
  useContext,
  useReducer,
} from "react";
import CardsForSaleSection from "./components/cards-for-sale-section";
import type { GameAction, GameError, GameState, PlayerId } from "./types";
import { reduceGamestate } from "./pure-logic/reduce-game-state";
import { gameConfig, initialGameState } from "./game-config";
import { Circle, Coins, FaceAngry, FaceSlightlySmiling } from "lucide-react";
import { costSymbols } from "./components/constants";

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

export const playerSymbols: Record<PlayerId, ReactNode> = {
  p1: <FaceAngry />,
  p2: <FaceSlightlySmiling />,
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

  const player1 = state.players.p1;

  return (
    <div className="flex flex-col gap-7">
      <UiContext value={[uiState.state, dispatch]}>
        <div className="flex justify-center ">
          <h1
            className={`text-2xl rounded shadow   p-2 flex items-center gap-2 *:
              ${state.currPlayerId === "p1" ? "bg-black text-white" : "bg-white"}
              `}
          >
            Current Player: {playerSymbols[state.currPlayerId]}
          </h1>
        </div>
        <div className="flex flex-col gap-2">
          <div className="rounded-4xl shadow flex gap-2 p-2 min-h-10 bg-white">
            {Array.from({ length: state.players.p2.bonusPoints }).map(() => (
              <span className="rounded-full  shadow-xl p-2 bg-sky-600 text-white">
                <Circle />
              </span>
            ))}
          </div>
          <div className="rounded-4xl shadow bg-black  grid grid-cols-12 gap-2 p-2 min-h-10 items-center">
            {Array.from({ length: state.players.p1.bonusPoints }).map(() => (
              <span className="h-5 w-5 rounded-full flex justify-center items-center shadow-xl p-1 bg-sky-600 text-white ">
                <Circle />
              </span>
            ))}
          </div>
        </div>
        <CardsForSaleSection cardsForSale={state.cardsForSale} />

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded shadow bg-white p-2 flex flex-col gap-5">
            <h1 className="text-xl mb-1 flex self-center">
              {playerSymbols.p2}
            </h1>
            <div className="flex gap-2 flex-wrap ">
              {Array.from({ length: player1.coins }).map(
                () => costSymbols.coins,
              )}
            </div>
            <div className="flex gap-2 flex-wrap"></div>
          </div>
          <div className="bg-black rounded shadow text-white p-2">
            <h1 className="text-xl mb-2 flex justify-center">
              {playerSymbols.p1}
            </h1>
            <div>{JSON.stringify(state.players.p1, null, 2)}</div>
          </div>
        </div>
        {uiState.error && (
          <div className="mt-5 rounded shadow flex justify-center p-2 bg-red-900 text-white">
            <h1 className="text-xl">{JSON.stringify(uiState.error)}</h1>
          </div>
        )}
      </UiContext>
    </div>
  );
}
