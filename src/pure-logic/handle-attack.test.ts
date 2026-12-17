import {
  makeChooseAttackRegionAction,
  makeAttackGrant,
  makeBlankPlayer,
  makeBlankPlayers,
  makeBlankRegionState,
  makeBlankRegionStates,
  makeBlankState,
} from "../factories";
import type {
  ChooseAttackRegionAction,
  GameError,
  GameState,
  Player,
  RegionState,
} from "../types";
import { handleAttack } from "./handle-attack";

describe("handleAttack", () => {
  it("should reject attack if the region was not presented by the grant", () => {
    const grant = makeAttackGrant(["r1", "r2"], 2);
    const state: GameState = {
      ...makeBlankState(),
      players: {
        ...makeBlankPlayers(),
        p1: {
          ...makeBlankPlayer("p1"),
          actionGrants: [grant],
        },
      },
    };
    const action: ChooseAttackRegionAction = makeChooseAttackRegionAction(
      "p1",
      "r3",
    );

    const newStateResult = handleAttack(state, action.chosenRegionId);
    if (newStateResult.ok) {
      throw new Error("should not be ok. State: " + newStateResult.value);
    }
    const error = newStateResult.error;

    const expected: GameError = "attack-on-this-region-was-not-granted";

    expect(error).toEqual(expected);
  });

  it("should add the correct amount of attack points. Case: attacker is the same as before", () => {
    const attackPoints = 2;
    const prevAttackPoints = 1;
    const grant = makeAttackGrant(["r1", "r2"], attackPoints);
    const attackerId = "p1";
    const attackedRegionId = "r1";
    const regionState: RegionState = {
      ...makeBlankRegionState(attackedRegionId),
      attackState: {
        attackedBy: attackerId,
        attackPoints: prevAttackPoints,
      },
    };
    const state: GameState = {
      ...makeBlankState(),
      players: {
        ...makeBlankPlayers(),
        p1: {
          ...makeBlankPlayer("p1"),
          actionGrants: [grant],
        },
      },
      regionStates: {
        ...makeBlankRegionStates(),
        [attackedRegionId]: regionState,
      },
    };
    const action: ChooseAttackRegionAction = makeChooseAttackRegionAction(
      attackerId,
      attackedRegionId,
    );

    const newStateResult = handleAttack(state, action.chosenRegionId);
    if (!newStateResult.ok) {
      throw new Error("should be ok. Msg: " + newStateResult.error);
    }
    const newState = newStateResult.value;

    const expectedRegion: RegionState = {
      ...makeBlankRegionState(attackedRegionId),
      attackState: {
        attackedBy: attackerId,
        attackPoints: prevAttackPoints + attackPoints,
      },
    };

    expect(newState.regionStates[attackedRegionId]).toEqual(expectedRegion);
  });

  it("should add the correct amount of attack points. Case: Region was unattacked", () => {
    const attackPoints = 2;
    const grant = makeAttackGrant(["r1", "r2"], attackPoints);
    const attackerId = "p1";
    const attackedRegionId = "r1";
    const regionState: RegionState = {
      ...makeBlankRegionState(attackedRegionId),
      attackState: undefined,
    };
    const state: GameState = {
      ...makeBlankState(),
      players: {
        ...makeBlankPlayers(),
        p1: {
          ...makeBlankPlayer("p1"),
          actionGrants: [grant],
        },
      },
      regionStates: {
        ...makeBlankRegionStates(),
        [attackedRegionId]: regionState,
      },
    };
    const action: ChooseAttackRegionAction = makeChooseAttackRegionAction(
      attackerId,
      attackedRegionId,
    );

    const newStateResult = handleAttack(state, action.chosenRegionId);
    if (!newStateResult.ok) {
      throw new Error("should be ok. Msg: " + newStateResult.error);
    }
    const newState = newStateResult.value;

    const expectedRegion: RegionState = {
      ...makeBlankRegionState(attackedRegionId),
      attackState: {
        attackedBy: attackerId,
        attackPoints,
      },
    };

    expect(newState.regionStates[attackedRegionId]).toEqual(expectedRegion);
  });

  it("should add the correct amount of attack points. Case: Enemy currently attacks, but is stronger", () => {
    const attackPoints = 2;
    const enemyPoints = 3;
    const grant = makeAttackGrant(["r1", "r2"], attackPoints);
    const attackerId = "p1";
    const enemyId = "p2";
    const attackedRegionId = "r1";
    const regionState: RegionState = {
      ...makeBlankRegionState(attackedRegionId),
      attackState: {
        attackedBy: enemyId,
        attackPoints: enemyPoints,
      },
    };
    const state: GameState = {
      ...makeBlankState(),
      players: {
        ...makeBlankPlayers(),
        p1: {
          ...makeBlankPlayer("p1"),
          actionGrants: [grant],
        },
      },
      regionStates: {
        ...makeBlankRegionStates(),
        [attackedRegionId]: regionState,
      },
    };
    const action: ChooseAttackRegionAction = makeChooseAttackRegionAction(
      attackerId,
      attackedRegionId,
    );

    const newStateResult = handleAttack(state, action.chosenRegionId);
    if (!newStateResult.ok) {
      throw new Error("should be ok. Msg: " + newStateResult.error);
    }
    const newState = newStateResult.value;

    const expectedRegion: RegionState = {
      ...makeBlankRegionState(attackedRegionId),
      attackState: {
        attackedBy: enemyId,
        attackPoints: enemyPoints - attackPoints,
      },
    };

    expect(newState.regionStates[attackedRegionId]).toEqual(expectedRegion);
  });

  it("should add the correct amount of attack points. Case: Enemy currently attacks, but is weaker", () => {
    const attackPoints = 2;
    const enemyPoints = 1;
    const grant = makeAttackGrant(["r1", "r2"], attackPoints);
    const attackerId = "p1";
    const enemyId = "p2";
    const attackedRegionId = "r1";
    const regionState: RegionState = {
      ...makeBlankRegionState(attackedRegionId),
      attackState: {
        attackedBy: enemyId,
        attackPoints: enemyPoints,
      },
    };
    const state: GameState = {
      ...makeBlankState(),
      players: {
        ...makeBlankPlayers(),
        p1: {
          ...makeBlankPlayer("p1"),
          actionGrants: [grant],
        },
      },
      regionStates: {
        ...makeBlankRegionStates(),
        [attackedRegionId]: regionState,
      },
    };
    const action: ChooseAttackRegionAction = makeChooseAttackRegionAction(
      attackerId,
      attackedRegionId,
    );

    const newStateResult = handleAttack(state, action.chosenRegionId);
    if (!newStateResult.ok) {
      throw new Error("should be ok. Msg: " + newStateResult.error);
    }
    const newState = newStateResult.value;

    const expectedRegion: RegionState = {
      ...makeBlankRegionState(attackedRegionId),
      attackState: {
        attackedBy: attackerId,
        attackPoints: attackPoints - enemyPoints,
      },
    };

    expect(newState.regionStates[attackedRegionId]).toEqual(expectedRegion);
  });
  it("should add the correct amount of attack points. Case: Both attackers have equal amounts of strength", () => {
    const attackPoints = 2;
    const enemyPoints = attackPoints;
    const grant = makeAttackGrant(["r1", "r2"], attackPoints);
    const attackerId = "p1";
    const enemyId = "p2";
    const attackedRegionId = "r1";
    const regionState: RegionState = {
      ...makeBlankRegionState(attackedRegionId),
      attackState: {
        attackedBy: enemyId,
        attackPoints: enemyPoints,
      },
    };
    const state: GameState = {
      ...makeBlankState(),
      players: {
        ...makeBlankPlayers(),
        p1: {
          ...makeBlankPlayer("p1"),
          actionGrants: [grant],
        },
      },
      regionStates: {
        ...makeBlankRegionStates(),
        [attackedRegionId]: regionState,
      },
    };
    const action: ChooseAttackRegionAction = makeChooseAttackRegionAction(
      attackerId,
      attackedRegionId,
    );

    const newStateResult = handleAttack(state, action.chosenRegionId);
    if (!newStateResult.ok) {
      throw new Error("should be ok. Msg: " + newStateResult.error);
    }
    const newState = newStateResult.value;

    const expectedRegion: RegionState = {
      ...makeBlankRegionState(attackedRegionId),
      attackState: undefined,
    };
    expect(newState.regionStates[attackedRegionId]).toEqual(expectedRegion);
  });

  it("should remove the attack grant after the action is completed", () => {
    const attackPoints = 2;
    const grant = makeAttackGrant(["r1", "r2"], attackPoints);
    const attackerId = "p1";
    const attackedRegionId = "r1";

    const state: GameState = {
      ...makeBlankState(),
      players: {
        ...makeBlankPlayers(),
        p1: {
          ...makeBlankPlayer("p1"),
          actionGrants: [grant],
        },
      },
      regionStates: {
        ...makeBlankRegionStates(),
      },
    };
    const action: ChooseAttackRegionAction = makeChooseAttackRegionAction(
      attackerId,
      attackedRegionId,
    );

    const newStateResult = handleAttack(state, action.chosenRegionId);
    if (!newStateResult.ok) {
      throw new Error("should be ok. Msg: " + newStateResult.error);
    }
    const newState = newStateResult.value;
    const newPlayer: Player = newState.players[attackerId];

    const expected: Player = {
      ...makeBlankPlayer(attackerId),
      actionGrants: [],
    };

    expect(newPlayer).toEqual(expected);
  });
});
