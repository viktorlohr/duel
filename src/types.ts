import type { Result } from "./result";

export type Card = {
  cardId: CardId;
  level: number;
  cost: Cost;
  grants: ActionGrant[];
};

export type CostKey = "coins" | AbilityId;

export type Cost = Record<CostKey, number>;

export type ActionGrantBase = { grantId: string };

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

export type ActionGrant =
  AttackGrant | BonusGrant | AbilityGrant | DecisionGrant;

export type GameActionBase = {
  actionId: string;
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
export type AddCoinsAction = GameActionBase & {
  kind: "add-coins";
  coins: number;
};
export type GameAction =
  | BuyCardAction
  | SellCardAction
  | BuyRegionAction
  | AttackAction
  | AddCoinsAction;

export type GameState = {
  currPlayerId: PlayerId;
  cardsForSale: CardId[];
  regionsForSale: RegionId[];
  regions: Record<RegionId, RegionState>;
  players: Record<PlayerId, Player>;
};

export type Region = {
  regionId: RegionId;
  cost: Cost;
  grants: ActionGrant[];
};

export type RegionState = {
  ownedBy: PlayerId | undefined;
  attackedBy: { playerId: PlayerId; attackPoints: number } | undefined;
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

export type AbilityId = "a1" | "a2" | "a3";
export type RegionId = "r1" | "r2" | "r3";
export type PlayerId = "p1" | "p2";
export type CardId = "c1" | "c2" | "c3";
export type BuffId = "b1" | "b2" | "b3";

export type GameResult = Result<GameState>;

export type GameError =
  "not-enough-coins" | "not-for-sale" | "unknown-command" | "not-implemented";

export type CardConfig = Record<CardId, Card>;
export type RegionConfig = Record<RegionId, Region>;
export type BuffConfig = Record<BuffId, Buff>;

export type GameConfig = {
  cardConfig: CardConfig;
  regionConfig: RegionConfig;
  buffConfig: BuffConfig;
};
