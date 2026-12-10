import type { Result } from "./result";

export type Card = {
  cardId: CardId;
  level: number;
  cost: Cost;
  grants: ActionGrant[];
};

export type Cost = Partial<Record<"coins" | AbilityId, number>>;

export type ActionGrant =
  | {
      kind: "grant-attack";
      attackPoints: number;
      possibleRegions: RegionId[];
    }
  | {
      kind: "grant-bonus";
      bonusPoints: number;
    }
  | {
      kind: "grant-decision";
      possibleGrants: ActionGrant[];
    };

export type GameActionBase = {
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
  currentPlayer: PlayerId;
  cardsForSale: CardId[];
  regionsForSale: RegionId[];
  regionStates: Record<RegionId, Region>;
  playerStates: Record<PlayerId, Player>;
};

type Region = {
  ownedBy: PlayerId | undefined;
  attackedBy: { playerId: PlayerId; attackPoints: number } | undefined;
};

type Player = {
  playerId: PlayerId;
  coins: number;
  abilities: Record<AbilityId, number>;
  jokerAbilities: JokerAbility[];
  bonusPoints: number;
  buffs: BuffId[];

  // only when there are no grants left will the game switch turns
  actionGrants: ActionGrant[];
};

export type Buff = {
  buffId: BuffId;
  modifier:
    | { kind: "grant-additional-attack-point" }
    | { kind: "grant-arbitrary-attack-position" };
};

type JokerAbility = AbilityId[]; // represents choices

type AbilityId = "a1" | "a2" | "a3";
type RegionId = "r1" | "r2" | "r3";
type PlayerId = "p1" | "p2";
type CardId = "c1" | "c2" | "c3";
type BuffId = "b1" | "b2" | "b3";

export type GameResult = Result<GameState>;

export type GameError =
  "not-enough-coins" | "unknown-command" | "not-implemented";

export type GameConfig = {
  cards: Record<CardId, Card>;
  regions: Record<RegionId, Region>;
  buffs: Record<BuffId, Buff>;
};
