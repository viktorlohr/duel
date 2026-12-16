import {
  makeBlankGameConfig,
  makeBlankPlayers,
  makeBlankState,
  makeBuyCardAction,
  makeEmptyAction,
} from "../factories";
import type { GameState } from "../types";
import { reduceGamestate } from "./reduce-game-state";

describe("reduceGameState", () => {
  const blankState = makeBlankState();
  const someAction = makeBuyCardAction("c1", "p1");
  const blankConfig = makeBlankGameConfig();

  it("rejects an action if not performed by the current player", () => {
    const state: GameState = {
      ...blankState,
      currPlayerId: "p2",
      players: {
        ...makeBlankPlayers(),
      },
    };

    const newStateResult = reduceGamestate(state, someAction, blankConfig);
    if (newStateResult.ok) {
      throw new Error(
        "should not be ok. State: " +
          JSON.stringify(newStateResult.value, null, 2),
      );
    }

    expect(newStateResult.error).toEqual(
      "action-not-performed-by-current-player",
    );
  });

  it("switches turns on empty ActionGrant array and sets new player's ActionGrant array to the initial grants ", () => {
    const state = makeBlankState();
    const action = makeEmptyAction("p1");
    const gameConfig = makeBlankGameConfig();

    const newStateResult = reduceGamestate(state, action, gameConfig);

    if (!newStateResult.ok) {
      throw new Error(
        "should be ok. Msg: " + JSON.stringify(newStateResult.error),
      );
    }

    const newState = newStateResult.value;

    expect(newState.currPlayerId).toEqual("p2");
    expect(newState.players.p2.actionGrants.map((grant) => grant.kind)).toEqual(
      ["buy-card"],
    );
  });
});
