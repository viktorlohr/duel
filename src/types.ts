type CardBase = {
  cardId: CardId;
  chapter: number;
  cost: Cost;
  grants: GameActionGrant[];
};

export type Cost 

export type GameActionGrant =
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
      possibleGrants: GameActionGrant[];
    };

export type GameActionBase = {
  performedBy: PlayerId;
  origin: CardId;
};

export type GameAction = GameActionBase &
  (
    | {
        kind: "attack";
        attackPoints: number;
        region: RegionId;
      }
    | {}
  );

export type GameState = {
  currentPlayer: PlayerId;
  regionStates: Record<RegionId, RegionState>;
  playerStates: Record<PlayerId, PlayerState>;
};

type RegionState = {
  ownedBy: PlayerId | undefined;
  attackedBy: { playerId: PlayerId; attackPoints: number } | undefined;
};

type PlayerState = {
  coins: number;
};

type RegionId = "r1" | "r2" | "r3";
type PlayerId = "p1" | "p2";
type CardId = "c1" | "c2" | "c3";
