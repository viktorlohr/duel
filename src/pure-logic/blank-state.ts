import { blankCost } from "../game-config";
import type { Card, CardConfig, CardId, GameState } from "../types";

export const blankState: GameState = {
  currentPlayer: "p1",
  cardsForSale: [],
  regionsForSale: [],
  players: {
    p1: {
      playerId: "p1",
      coins: 0,
      abilities: {
        a1: 0,
        a2: 0,
        a3: 0,
      },
      jokerAbilities: [],
      bonusPoints: 2,
      buffs: [],
      actionGrants: [],
      playedCards: [],
    },
    p2: {
      playerId: "p2",
      coins: 0,
      abilities: {
        a1: 0,
        a2: 0,
        a3: 0,
      },
      jokerAbilities: [],
      bonusPoints: 2,
      buffs: [],
      actionGrants: [],
      playedCards: [],
    },
  },
  regions: {
    r1: {
      ownedBy: undefined,
      attackedBy: undefined,
    },
    r2: {
      ownedBy: undefined,
      attackedBy: undefined,
    },
    r3: {
      ownedBy: undefined,
      attackedBy: undefined,
    },
  },
};

export const blankCardConfig: CardConfig = {
  c1: makeBlankCard("c1"),
  c2: makeBlankCard("c2"),
  c3: makeBlankCard("c3"),
};

function makeBlankCard(cardId: CardId): Card {
  return {
    cardId,
    level: 1,
    cost: {
      ...blankCost,
    },
    grants: [],
  };
}
