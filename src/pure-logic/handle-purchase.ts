import { ok } from "../result";
import { err } from "../result";

import {
  type AbilityId,
  type ActionGrant,
  type BuyCardAction,
  type CardConfig,
  type Cost,
  type GameResult,
  type GameState,
  type Player,
} from "../types";

export function handleBuyCard(
  state: GameState,
  action: BuyCardAction,
  cardConfig: CardConfig,
): GameResult {
  const pId = action.performedBy;
  const player = state.players[pId];
  const cardId = action.cardId;
  const card = cardConfig[cardId];
  const cost = card.cost;
  const coinCost = calculateCoinCost(player, cost);

  if (!state.cardsForSale.includes(action.cardId)) {
    return err("not-for-sale");
  }

  if (coinCost > player.coins) {
    return err("not-enough-coins");
  }

  const updatedPlayer = tryResolveGrantsImmediately({
    ...player,
    coins: player.coins - coinCost,
    actionGrants: [...card.grants, ...player.actionGrants],
    playedCards: [cardId, ...player.playedCards],
  });

  return ok({
    ...state,
    cardsForSale: state.cardsForSale.filter((cid) => cid != cardId),

    players: { ...state.players, [pId]: updatedPlayer },
  });
}

function calculateCoinCost(player: Player, cost: Cost): number {
  const abilityIds = Object.keys(player.abilities) as AbilityId[];

  let missing = 0;
  abilityIds.forEach((id) => {
    const difference = cost[id] - player.abilities[id];
    if (difference > 0) {
      missing += difference;
    }
  });

  return cost.coins + missing;
}

function tryResolveGrantsImmediately(player: Player): Player {
  let abilities = player.abilities;
  let bonusPoints = player.bonusPoints;
  let actionGrants: ActionGrant[] = [];

  player.actionGrants.forEach((grant) => {
    switch (grant.kind) {
      case "grant-abilities":
        grant.abilityIds.forEach((id) => {
          abilities[id] += 1;
        });
        break;
      case "grant-bonus":
        bonusPoints += grant.bonusPoints;
        break;
      default:
        actionGrants.push(grant);
    }
  });

  return { ...player, abilities, bonusPoints, actionGrants };
}
