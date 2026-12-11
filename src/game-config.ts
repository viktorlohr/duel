import { blankCost } from "./test/blank-game-data";
import type { CardConfig, Cost } from "./types";

export const cardConfig: CardConfig = {
  c1: {
    cardId: "c1",
    level: 1,
    cost: {
      ...blankCost,
      a1: 1,
      a2: 1,
    },
    grants: [
      { kind: "grant-attack", attackPoints: 2, possibleRegions: ["r1", "r2"] },
    ],
  },
  c2: {
    cardId: "c2",
    level: 1,
    cost: {
      ...blankCost,
      coins: 1,
    },
    grants: [{ kind: "grant-bonus", bonusPoints: 1 }],
  },
  c3: {
    cardId: "c3",
    level: 1,
    cost: {
      ...blankCost,
      a3: 1,
    },
    grants: [{ kind: "grant-abilities", abilities: ["a1", "a2", "a3"] }],
  },
};
