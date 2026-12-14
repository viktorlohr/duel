import {
  makeAbilityGrant,
  makeAttackGrant,
  makeBlankCost,
  makeBlankPlayer,
  makeBlankState,
  makeBonusGrant,
  makeBuyCardAction,
  makeBuyCardGrant,
} from "./factories";
import type { CardConfig, GameConfig, GameState, Player } from "./types";

export const cardConfig: CardConfig = {
  c1: {
    cardId: "c1",
    level: 1,
    cost: {
      ...makeBlankCost(),
      a1: 2,
      a2: 3,
      coins: 2,
    },
    grants: [makeAttackGrant(["r1", "r2"], 3)],
  },
  c2: {
    cardId: "c2",
    level: 1,
    cost: {
      ...makeBlankCost(),
      coins: 1,
      a1: 1,
      a2: 1,
    },
    grants: [makeAbilityGrant(["a1", "a1"])],
  },
  c3: {
    cardId: "c3",
    level: 1,
    cost: {
      ...makeBlankCost(),
      a2: 1,
      a3: 1,
    },
    grants: [makeBonusGrant(2)],
  },
};

// export const regionConfig: RegionConfig = {
//   r1: {
//     ...makeBlankRegion("r1"),
//   },
//   r2: {
//     ...makeBlankRegion("r2"),
//   },
//   r3: {
//     ...makeBlankRegion("r3"),
//   },
// };

// export const buffConfig: BuffConfig = {
//   b1: {
//     ...makeBlankBuff("b1"),
//   },
//   b2: {
//     ...makeBlankBuff("b2"),
//   },
//   b3: {
//     ...makeBlankBuff("b3"),
//   },
// };

export const gameConfig: GameConfig = {
  cardConfig,
  // regionConfig,
  // buffConfig,
};

export const initialP1: Player = {
  ...makeBlankPlayer("p1"),
  coins: 2,
  actionGrants: [makeBuyCardGrant()],
};
export const initialP2: Player = {
  ...makeBlankPlayer("p2"),
  coins: 3,
};

export const initialGameState: GameState = {
  ...makeBlankState(),
  players: {
    p1: initialP1,
    p2: initialP2,
  },
  cardsForSale: ["c1", "c2", "c3"],
};
