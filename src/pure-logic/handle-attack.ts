import { err, ok } from "../result";
import type {
  AttackAction,
  GameResult,
  GameState,
  Player,
  PlayerId,
  RegionId,
  RegionState,
} from "../types";

export function handleAttack(
  state: GameState,
  action: AttackAction,
): GameResult {
  const currPlayer = state.players[state.currPlayerId];

  const grant = currPlayer.actionGrants.find(
    (grant) => grant.grantId === action.grantedBy,
  );

  if (!grant) {
    return err("grant with that id does not exist");
  }

  if (!(grant.kind === "grant-attack")) {
    throw new Error("should be attack grant");
  }

  if (!(grant.attackPoints === action.attackPoints)) {
    return err("amount of attack points was not granted");
  }

  if (!grant.possibleRegions.includes(action.regionId)) {
    return err("attack on this region was not granted");
  }

  const regionState = state.regionStates[action.regionId];

  const newRegionState = applyAttackPoints(
    action.attackPoints,
    action.performedBy,
    regionState,
  );

  const newRegionStates: Record<RegionId, RegionState> = {
    ...state.regionStates,
    [action.regionId]: newRegionState,
  };

  const newPlayer: Player = {
    ...currPlayer,
    actionGrants: currPlayer.actionGrants.filter(
      (g) => g.grantId !== grant.grantId,
    ),
  };

  return ok({
    ...state,
    regionStates: {
      ...newRegionStates,
    },
    players : {
      ...state.players,
      [action.performedBy]: newPlayer
    }
  });
}

function applyAttackPoints(
  points: number,
  attacker: PlayerId,
  regionState: RegionState,
): RegionState {
  if (!regionState.attackState) {
    return {
      ...regionState,
      attackState: {
        attackedBy: attacker,
        attackPoints: points,
      },
    };
  }

  const currPlayerId = regionState.attackState.attackedBy;
  const attackState = regionState.attackState;

  if (attacker === currPlayerId) {
    return {
      ...regionState,
      attackState: {
        ...attackState,
        attackPoints: attackState.attackPoints + points,
      },
    };
  }

  const newPoints = attackState.attackPoints - points;
  if (newPoints === 0) {
    return {
      ...regionState,
      attackState: undefined,
    };
  } else if (newPoints < 0) {
    return {
      ...regionState,
      attackState: {
        ...attackState,
        attackedBy: attacker,
        attackPoints: -newPoints,
      },
    };
  } else {
    return {
      ...regionState,
      attackState: {
        ...attackState,
        attackPoints: newPoints,
      },
    };
  }
}
