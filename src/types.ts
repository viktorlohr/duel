import type { Result } from "./result";

export const ABILITY_IDS = ["a1", "a2", "a3"] as const;
export type AbilityId = (typeof ABILITY_IDS)[number];
export const REGION_IDS = ["r1", "r2", "r3"] as const;
export type RegionId = (typeof REGION_IDS)[number];
export const PLAYER_IDS = ["p1", "p2"] as const;
export type PlayerId = (typeof PLAYER_IDS)[number];
export const CARD_IDS = ["c1", "c2", "c3"] as const;
export type CardId = (typeof CARD_IDS)[number];
export const BUFF_IDS = ["b1", "b2", "b3"] as const;
export type BuffId = (typeof BUFF_IDS)[number];

export type Card = {
  cardId: CardId;
  level: number;
  cost: Cost;
  grants: ActionGrant[];
};

export type CostKey = "coins" | AbilityId;

export type Cost = Record<CostKey, number>;

export type ActionGrantId = string;
export type ActionGrantBase = { grantId: ActionGrantId };

export type AttackGrant = ActionGrantBase & {
  kind: "grant-attack";
  attackPoints: number;
  possibleRegions: [RegionId, RegionId];
};

export type BonusGrant = ActionGrantBase & {
  kind: "grant-bonus";
  bonusPoints: number;
};

export type AbilityGrant = ActionGrantBase & {
  kind: "grant-abilities";
  abilityIds: AbilityId[];
};

export type DecisionGrant = ActionGrantBase & {
  kind: "grant-decision";
  possibleGrants: ActionGrant[];
};

export type BuyCardGrant = ActionGrantBase & {
  kind: "buy-card";
};

export type ActionGrant =
  BuyCardGrant | AttackGrant | BonusGrant | AbilityGrant | DecisionGrant;

export type GameActionBase = {
  // grantedBy: ActionGrantId;
  performedBy: PlayerId;
};

export type BuyCardAction = GameActionBase & {
  kind: "buy-card";
  cardId: CardId;
};

export type SellCardAction = GameActionBase & {
  kind: "sell-card";
  cardId: CardId;
};

export type BuyRegionAction = GameActionBase & {
  kind: "buy-region";
  regionId: RegionId;
};

export type AttackAction = GameActionBase & {
  kind: "attack";
  attackPoints: number;
  regionId: RegionId;
};

export type ChooseAttackRegionAction = GameActionBase & {
  kind: "choose-attack-region";
  chosenRegionId: RegionId;
};

export type AddCoinsAction = GameActionBase & {
  kind: "add-coins";
  coins: number;
};

// for testing purposes
export type EmptyAction = GameActionBase & {
  kind: "empty-action";
};

export type GameAction =
  | BuyCardAction
  | SellCardAction
  | BuyRegionAction
  | AttackAction
  | ChooseAttackRegionAction
  | AddCoinsAction
  | EmptyAction;

export type GameState = {
  currPlayerId: PlayerId;
  cardsForSale: CardId[];
  discardedCards: CardId[];
  regionsForSale: RegionId[];
  regionStates: Record<RegionId, RegionState>;
  players: Record<PlayerId, Player>;
  chapter: number;
};

export type Region = {
  regionId: RegionId;
  cost: Cost;
  grants: ActionGrant[];
};

export type RegionState = {
  regionId: RegionId;
  ownedBy: PlayerId | undefined;
  attackState: { attackedBy: PlayerId; attackPoints: number } | undefined;
};

export type Player = {
  playerId: PlayerId;
  coins: number;
  abilities: Record<AbilityId, number>;
  jokerAbilities: JokerAbility[];
  bonusPoints: number;
  buffs: BuffId[];
  actionGrants: ActionGrant[];
  playedCards: CardId[];
};

export type Buff = {
  buffId: BuffId;
  modifier:
    | { kind: "grant-nothing-yet" }
    | { kind: "grant-additional-attack-point" }
    | { kind: "grant-arbitrary-attack-position" };
};

export type JokerAbility = AbilityId[]; // represents choices

export type GameResult = Result<GameState>;

export type GameError =
  | "action-not-performed-by-current-player"
  | "player-was-not-granted-to-buy-or-sell-card"
  | "grant-with-that-id-does-not-exist"
  | "amount-of-attack-points-was-not-granted"
  | "attack-on-this-region-was-not-granted"
  | "not-enough-coins"
  | "not-for-sale"
  | "unknown-command"
  | "not-implemented";

export type CardConfig = Record<CardId, Card>;
export type RegionConfig = Record<RegionId, Region>;
export type BuffConfig = Record<BuffId, Buff>;

export type GameConfig = {
  cardConfig: CardConfig;
  // regionConfig: RegionConfig;
  // buffConfig: BuffConfig;
};
