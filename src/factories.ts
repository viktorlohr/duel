import type {
  AbilityGrant,
  AbilityId,
  ActionGrant,
  BonusGrant,
  RegionId,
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
  BuyCardAction,
  DecisionGrant,
  GameConfig,
  BuyCardGrant,
  EmptyAction,
  AttackAction,
  RegionState,
  ChooseAttackRegionAction,
  SellCardAction,
} from "./types";

export function makeAttackGrant(
  possibleRegions: [RegionId, RegionId],
  attackPoints: number,
): ActionGrant {
  return {
    grantId: crypto.randomUUID(),
    kind: "grant-attack",
    possibleRegions,
    attackPoints,
  };
}

export function makeAbilityGrant(abilityIds: AbilityId[]): AbilityGrant {
  return {
    grantId: crypto.randomUUID(),
    kind: "grant-abilities",
    abilityIds,
  };
}

export function makeBonusGrant(bonusPoints: number): BonusGrant {
  return {
    grantId: crypto.randomUUID(),
    kind: "grant-bonus",
    bonusPoints,
  };
}

export function makeDecisionGrant(
  possibleGrants: ActionGrant[],
): DecisionGrant {
  return {
    grantId: crypto.randomUUID(),
    kind: "grant-decision",
    possibleGrants,
  };
}

export function makeBlankAbilites(): Record<AbilityId, number> {
  return {
    a1: 0,
    a2: 0,
    a3: 0,
  };
}

export function makeBlankCost(): Cost {
  return {
    coins: 0,
    ...makeBlankAbilites(),
  };
}
export function makeBlankPlayer(playerId: PlayerId): Player {
  return {
    playerId,
    coins: 0,
    abilities: {
      ...makeBlankAbilites(),
    },
    jokerAbilities: [],
    bonusPoints: 0,
    buffs: [],
    actionGrants: [],
    playedCards: [],
  };
}

export function makeBlankPlayers(): Record<PlayerId, Player> {
  return { p1: makeBlankPlayer("p1"), p2: makeBlankPlayer("p2") };
}

export function makeBlankRegionState(regionId: RegionId): RegionState {
  return {
    regionId,
    ownedBy: undefined,
    attackState: undefined,
  };
}

export function makeBlankRegionStates(): Record<RegionId, RegionState> {
  return {
    r1: makeBlankRegionState("r1"),
    r2: makeBlankRegionState("r2"),
    r3: makeBlankRegionState("r3"),
  };
}

export function makeBlankState(): GameState {
  return {
    currPlayerId: "p1",
    cardsForSale: [],
    discardedCards: [],
    regionsForSale: [],
    players: {
      ...makeBlankPlayers(),
    },
    regionStates: makeBlankRegionStates(),
    chapter: 1,
  };
}

export function makeBlankCardConfig(): CardConfig {
  return {
    c1: makeBlankCard("c1"),
    c2: makeBlankCard("c2"),
    c3: makeBlankCard("c3"),
  };
}

export function makeBlankGameConfig(): GameConfig {
  return {
    cardConfig: makeBlankCardConfig(),
    // regionConfig: makeBlankRegionConfig(),
    // buffConifg: ...
  };
}

export function makeBlankCard(cardId: CardId): Card {
  return {
    cardId,
    level: 1,
    cost: {
      ...makeBlankCost(),
    },
    grants: [],
  };
}

export function makeBlankRegion(regionId: RegionId): Region {
  return {
    regionId,
    cost: { ...makeBlankCost() },
    grants: [],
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

export function makeBuyCardAction(
  cardId: CardId,
  performedBy: PlayerId,
): BuyCardAction {
  return {
    kind: "buy-card",
    cardId,
    performedBy,
  };
}

export function makeSellCardAction(
  cardId: CardId,
  performedBy: PlayerId,
): SellCardAction {
  return {
    kind: "sell-card",
    cardId,
    performedBy,
  };
}

export function makeAttackAction(
  performedBy: PlayerId,
  regionId: RegionId,
  attackPoints: number,
): AttackAction {
  return {
    performedBy,
    kind: "attack",
    regionId,
    attackPoints,
  };
}

export function makeEmptyAction(performedBy: PlayerId): EmptyAction {
  return { performedBy, kind: "empty-action" };
}

export function makeBuyCardGrant(): BuyCardGrant {
  return { grantId: crypto.randomUUID(), kind: "buy-card" };
}

export function makeChooseAttackRegionAction(
  performedBy: PlayerId,
  chosenRegionId: RegionId,
): ChooseAttackRegionAction {
  return {
    kind: "choose-attack-region",
    performedBy,
    chosenRegionId,
  };
}
