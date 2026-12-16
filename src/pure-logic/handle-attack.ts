import { err } from "../result";
import type { GameAction, GameResult, GameState } from "../types";

export function handleAttack(state: GameState, action: GameAction): GameResult {
  const currPlayer = state.players[state.currPlayerId];

  if (
    !currPlayer.actionGrants.some((grant) => grant.grantId === action.grantedBy)
  ) {
    return err("grant with that id does not exist");
  }
}
