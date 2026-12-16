import {
  makeAttackAction,
  makeAttackGrant,
  makeBlankPlayer,
  makeBlankPlayers,
  makeBlankState,
} from "../factories";
import type { AttackAction, GameError, GameState } from "../types";
import { handleAttack } from "./handle-attack";

describe("handleAttack", () => {
  it("should reject an attack if the player does not have an action grant with the specified id", () => {
    const state: GameState = {
      ...makeBlankState(),
      players: {
        ...makeBlankPlayers(),
        p1: {
          ...makeBlankPlayer("p1"),
          actionGrants: [],
        },
      },
    };
    const action: AttackAction = makeAttackAction(
      "p1",
      "some-unknown-id",
      "r1",
      2,
    );

    const newStateResult = handleAttack(state, action);
    if (newStateResult.ok) {
      throw new Error("should not be ok. State: " + newStateResult.value);
    }
    const error = newStateResult.error;

    const expected: GameError = "grant with that id does not exist";
    expect(error).toEqual(expected);
  });

  it("should reject the action if the attack points do not match the grant", () => {
    const grant = makeAttackGrant(["r1", "r2"], 2);
    const grantId = grant.grantId;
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
    const action: AttackAction = makeAttackAction("p1", grantId, "r1", 1);

    const newStateResult = handleAttack(state, action);
    if (newStateResult.ok) {
      throw new Error("should not be ok. State: " + newStateResult.value);
    }
    const error = newStateResult.error;

    const expected: GameError = "amount of attack points was not granted";

    expect(error).toEqual(expected);
  });

  it("should reject attack if the region was not presented by the grant", () => {
    const grant = makeAttackGrant(["r1", "r2"], 2);
    const grantId = grant.grantId;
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
    const action: AttackAction = makeAttackAction("p1", grantId, "r3", 1);

    const newStateResult = handleAttack(state, action);
    if (newStateResult.ok) {
      throw new Error("should not be ok. State: " + newStateResult.value);
    }
    const error = newStateResult.error;

    const expected: GameError = "amount of attack points was not granted";

    expect(error).toEqual(expected);
  });

  it.todo(
    "should add the correct amount of attack points to the chosen region",
    () => {
      const grant = makeAttackGrant(["r1", "r2"], 2);
      const grantId = grant.grantId;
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
      const action: AttackAction = makeAttackAction("p1", grantId, "r1", 2);

      const newStateResult = handleAttack(state, action);

      if (!newStateResult.ok) {
        throw new Error("should be ok. Msg: " + newStateResult.error);
      }
    },
  );
  it.todo("should remove the attack grant after the action is completed");
});
