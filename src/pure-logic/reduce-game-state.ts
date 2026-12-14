import type { GameAction, GameConfig, GameResult, GameState } from "../types";
import { err } from "../result";
import { handleBuyCard } from "./handle-purchase";

export function reduceGamestate(
  state: GameState,
  action: GameAction,
  config: GameConfig,
): GameResult {
  const currPlayer = state.players[state.currPlayerId];

  if (
    !currPlayer.actionGrants.some((grant) => grant.grantId === action.actionId)
  ) {
    return err("action-was-not-granted");
  }

  let newStateResult: GameResult;
  switch (action.kind) {
    case "buy-card":
      newStateResult = handleBuyCard(state, action, config.cardConfig);
      break;
    default:
      newStateResult = err("unknown-command");
  }

  if (!newStateResult.ok) {
    return newStateResult;
  }
  const result = newStateResult.value;
}
