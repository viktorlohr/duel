import { err, ok } from "../result";
import type { GameResult, GameState, SellCardAction } from "../types";

export function handleSell(
  state: GameState,
  action: SellCardAction,
): GameResult {
  const playerId = action.performedBy;
  const cardId = action.cardId;
  const player = state.players[playerId];

  const grant = player.actionGrants.find((grant) => grant.kind === "buy-card");
  if (!grant) {
    return err("player-was-not-granted-to-buy-or-sell-card");
  }
  const grantId = grant.grantId;

  const cardsForSale = state.cardsForSale.filter((id) => id !== cardId);
  const discardedCards = [...state.discardedCards, cardId];

  return ok({
    ...state,
    cardsForSale,
    discardedCards,
    players: {
      ...state.players,
      [playerId]: {
        ...player,
        actionGrants: player.actionGrants.filter(
          (grant) => grant.grantId !== grantId,
        ),
        coins: player.coins + state.chapter,
      },
    },
  });
}
