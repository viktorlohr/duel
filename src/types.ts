export type Card = {
  cardId: CardId;
  level: number;
  cost: Cost;
  grants: ActionGrant[];
};

export type Cost = Record<"coins" | AbilityId, number>;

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
export type GameAction = GameActionBase &
  (
    | {
        kind: "buy-card";
        cardId: CardId;
      }
    | {
        kind: "sell-card";
        cardId: CardId;
      }
    | {
        kind: "buy-region";
        regionId: RegionId;
      }
    | {
        kind: "attack";
        attackPoints: number;
        region: RegionId;
      }
    | {
        kind: "add-coins";
        coins: number;
      }
  );

export type GameState = {
  currentPlayer: PlayerId;
  cardsForSale: CardId[];
  regionsForSale: RegionId[];
  regionStates: Record<RegionId, RegionState>;
  playerStates: Record<PlayerId, PlayerState>;
};

type RegionState = {
  ownedBy: PlayerId | undefined;
  attackedBy: { playerId: PlayerId; attackPoints: number } | undefined;
};

type PlayerState = {
  playerId: PlayerId;
  coins: number;
  abilities: Record<AbilityId, number>;
  jokerAbilities: JokerAbility[];
  bonusPoints: number;
  buffs: BuffId[];

  // only when there are no grants left will the game switch turns
  actionGrants: ActionGrant[];
};

type JokerAbility = AbilityId[]; // represents choices

type AbilityId = "a1" | "a2" | "a3";
type RegionId = "r1" | "r2" | "r3";
type PlayerId = "p1" | "p2";
type CardId = "c1" | "c2" | "c3";
type BuffId = "b1" | "b2" | "b3";

export type GameError = "not-enough-coins";

export type Result<T, E = GameError> =
  { ok: true; value: T } | { ok: false; error: E };

export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
export const err = <E>(error: E): Result<never, E> => ({ ok: false, error });
