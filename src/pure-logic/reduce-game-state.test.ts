import {
  makeBlankCardConfig,
  makeBlankGameConfig,
  makeBlankPlayers,
  makeBlankState,
  makeBuyCardAction,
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

  it("rejects an action if the player was not granted to perform it", () => {
    const newStateResult = reduceGamestate(blankState, someAction, blankConfig);

    if (newStateResult.ok) {
      throw new Error(
        "should not be ok. State: " +
          JSON.stringify(newStateResult.value, null, 2),
      );
    }

    expect(newStateResult.error).toEqual("action-was-not-granted");
  });
  it.todo("routes actions correctly");
  it("switches turns on empty ActionGrant array which sets the new players ActionGrant array to the initial grants ", () => {
    const state = makeBlankState();
    const action = makeBuyCardAction("c1", "p1");
    const cardConfig = makeBlankCardConfig();
  });
});
