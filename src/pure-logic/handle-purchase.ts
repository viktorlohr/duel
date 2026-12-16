import { ok } from "../result";
import { err } from "../result";

import {
  ABILITY_IDS,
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

  const grant = player.actionGrants.find((grant) => grant.kind === "buy-card");
  if (!grant) {
    return err("player-was-not-granted-to-buy-card");
  }
  const otherGrants = player.actionGrants.filter(
    (g) => g.grantId !== grant.grantId,
  );

  if (!state.cardsForSale.includes(action.cardId)) {
    return err("not-for-sale");
  }

  console.log(coinCost);
  if (coinCost > player.coins) {
    return err("not-enough-coins");
  }

  const updatedPlayer = tryResolveGrantsImmediately({
    ...player,
    coins: player.coins - coinCost,
    actionGrants: [...card.grants, ...otherGrants],
    playedCards: [cardId, ...player.playedCards],
  });

  return ok({
    ...state,
    cardsForSale: state.cardsForSale.filter((cid) => cid != cardId),

    players: { ...state.players, [pId]: updatedPlayer },
  });
}

function calculateCoinCost(player: Player, cost: Cost): number {
  let missing = 0;
  ABILITY_IDS.forEach((id) => {
    const difference = cost[id] - player.abilities[id];
    if (difference > 0) {
      missing += difference;
    }
  });

  return cost.coins + missing;
}

function tryResolveGrantsImmediately(player: Player): Player {
  let abilities = { ...player.abilities };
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
