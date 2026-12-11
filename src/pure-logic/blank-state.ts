import type { GameState } from "../types";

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
