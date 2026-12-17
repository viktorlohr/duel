import {
  createContext,
  type Dispatch,
  type ReactNode,
  useContext,
  useReducer,
} from "react";
import CardsForSaleSection from "./components/cards-for-sale-section";
import {
  REGION_IDS,
  type GameAction,
  type GameError,
  type GameState,
  type PlayerId,
} from "./types";
import { reduceGamestate } from "./pure-logic/reduce-game-state";
import { gameConfig, initialGameState } from "./game-config";
import { FaceAngry, FaceSlightlySmiling, Info } from "lucide-react";
import { PlayerDashboard } from "./components/player-dashboard";
import BonusPointBar from "./components/bonus-point-bar";
import RegionDisplay from "./components/region-display";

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

  return (
    <div className="flex flex-col gap-5">
      <UiContext value={[uiState.state, dispatch]}>
        <div className="text-secondary self-center flex items-center gap-2">
          <Info />
          Disclaimer: This project is still a WIP
        </div>

        {uiState.error && (
          <div className="fixed left-1 rounded shadow-2xl flex justify-center p-2 bg-red-900 text-white">
            <h1 className="text-xl">{JSON.stringify(uiState.error)}</h1>
          </div>
        )}

        <div className="flex justify-center ">
          <h1
            className={`text-2xl rounded shadow   p-2 flex items-center gap-2 *:
              ${state.currPlayerId === "p1" ? "bg-black text-white" : "bg-white"}
              `}
          >
            Current Player: {playerSymbols[state.currPlayerId]}
          </h1>
        </div>

        <div className="flex justify-center gap-5">
          {REGION_IDS.map((id) => (
            <RegionDisplay regionState={state.regionStates[id]} />
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <BonusPointBar player={state.players.p2} />
          <BonusPointBar player={state.players.p1} />
        </div>

        <CardsForSaleSection cardsForSale={state.cardsForSale} />

        <div className="grid grid-cols-2 gap-3">
          <PlayerDashboard player={state.players.p2} />
          <PlayerDashboard player={state.players.p1} />
        </div>
      </UiContext>
    </div>
  );
}
