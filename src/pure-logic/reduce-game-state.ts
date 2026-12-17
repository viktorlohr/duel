import type { GameAction, GameConfig, GameResult, GameState } from "../types";
import { err, ok } from "../result";
import { handleBuyCard } from "./handle-purchase";
import { makeBuyCardGrant } from "../factories";
import { handleAttack } from "./handle-attack";
import { handleSell } from "./handle-sell";
// import { handleAttack } from "./handle-attack";

export function reduceGamestate(
  state: GameState,
  action: GameAction,
  config: GameConfig,
): GameResult {
  if (action.performedBy !== state.currPlayerId) {
    return err("action-not-performed-by-current-player");
  }
  let newStateResult: GameResult;
  switch (action.kind) {
    case "buy-card":
      newStateResult = handleBuyCard(state, action, config.cardConfig);
      break;
    // case "attack":
    //   newStateResult = handleAttack(state, action.regionId);
    //   break;
    case "choose-attack-region":
      newStateResult = handleAttack(state, action.chosenRegionId);
      break;
    case "sell-card":
      newStateResult = handleSell(state, action);
      break;

    case "empty-action":
      newStateResult = ok({ ...state });
      break;
    default:
      newStateResult = err("unknown-command");
  }

  if (!newStateResult.ok) {
    return newStateResult;
  }
  let newState = newStateResult.value;

  const currentPlayer = newState.players[newState.currPlayerId];

  if (currentPlayer.actionGrants.length === 0) {
    const nextPlayerId = newState.currPlayerId === "p1" ? "p2" : "p1";
    const nextPlayer = newState.players[nextPlayerId];
    newState = {
      ...newState,
      currPlayerId: nextPlayerId,
      players: {
        ...newState.players,
        [nextPlayerId]: {
          ...nextPlayer,
          actionGrants: [...nextPlayer.actionGrants, makeBuyCardGrant()],
        },
      },
    };
  }

  return ok(newState);
}
