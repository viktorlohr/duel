import type { GameAction, GameConfig, GameResult, GameState } from "../types";
import { err } from "../result";
import { handleBuyCard } from "./handle-purchase";

export function reduceGamestate(
  state: GameState,
  action: GameAction,
  config: GameConfig,
): GameResult {
  switch (action.kind) {
    case "buy-card":
      return handleBuyCard(state, action, config.cardConfig);
    default:
      return err("unknown-command");
  }
}
