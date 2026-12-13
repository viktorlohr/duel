import type {
  ActionGrant,
  Buff,
  BuffId,
  Card,
  CardConfig,
  CardId,
  Cost,
  GameState,
  Player,
  PlayerId,
  Region,
  RegionId,
} from "../types";

export const blankCost: Cost = {
  coins: 0,
  a1: 0,
  a2: 0,
  a3: 0,
};

export function makeBlankPlayer(playerId: PlayerId): Player {
  return {
    playerId,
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
  };
}

export const blankState: GameState = {
  currentPlayer: "p1",
  cardsForSale: [],
  regionsForSale: [],
  players: {
    p1: makeBlankPlayer("p1"),
    p2: makeBlankPlayer("p2"),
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

export function makeBlankCard(cardId: CardId): Card {
  return {
    cardId,
    level: 1,
    cost: {
      ...blankCost,
    },
    grants: [],
  };
}

export const someGrant: ActionGrant = {
  kind: "grant-bonus",
  bonusPoints: 1,
};

export function makeBlankRegion(regionId: RegionId): Region {
  return {
    regionId,
    cost: { ...blankCost },
    grants: [someGrant],
  };
}

export function makeBlankBuff(buffId: BuffId): Buff {
  return {
    buffId,
    modifier: {
      kind: "grant-nothing-yet",
    },
  };
}
