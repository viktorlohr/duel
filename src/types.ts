export type Card = {
  kind: "attack";
  attackPoints: number;
  possibleRegions: RegionId[];
};

export type GameAction = {
  kind: "attack";
  attackPoints: number;
  region: RegionId;
};

export type GameState = {
  currentPlayer: PlayerId;
  regionStates: Record<RegionId, RegionState>;
  playerStates: Record<PlayerId, PlayerState>;
};

type RegionState = {
  ownedBy: PlayerId | undefined;
  occupiedBy: { playerId: PlayerId; attackPoints: number } | undefined;
};

type PlayerState = {
  coins: number;
};

type RegionId = "r1" | "r2" | "r3";
type PlayerId = "p1" | "p2";
