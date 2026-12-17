import { err, ok } from "../result";
import type {
  GameResult,
  GameState,
  Player,
  PlayerId,
  RegionId,
  RegionState,
} from "../types";

export function handleAttack(
  state: GameState,
  chosenRegionId: RegionId,
): GameResult {
  const currPlayer = state.players[state.currPlayerId];
  const attackGrants = currPlayer.actionGrants.filter(
    (grant) => grant.kind === "grant-attack",
  );
  const grant = attackGrants.find((grant) =>
    grant.possibleRegions.includes(chosenRegionId),
  );

  if (!grant) {
    return err("attack-on-this-region-was-not-granted");
  }

  const regionState = state.regionStates[chosenRegionId];
  const newRegionState = applyAttackPoints(
    grant.attackPoints,
    state.currPlayerId,
    regionState,
  );

  const newRegionStates: Record<RegionId, RegionState> = {
    ...state.regionStates,
    [chosenRegionId]: newRegionState,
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
    players: {
      ...state.players,
      [state.currPlayerId]: newPlayer,
    },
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
