import type { BuyCardAction, CardConfig, GameState } from "../types";
import {
  makeAbilityGrant,
  makeBlankCard,
  makeBlankCardConfig,
  makeBlankCost,
  makeBlankPlayer,
  makeBlankState,
  makeBonusGrant,
  makeBuyCardAction,
} from "../factories";
import { handleBuyCard } from "./handle-purchase";

const state: GameState = {
  ...makeBlankState(),
  currPlayerId: "p1",
  cardsForSale: ["c1", "c2", "c3"],
  players: {
    ...makeBlankState().players,
    p1: {
      ...makeBlankPlayer("p1"),
      coins: 2,
      abilities: {
        a1: 2,
        a2: 1,
        a3: 0,
      },
    },
  },
};

const someGrant = makeBonusGrant(0);

const cardConfig: CardConfig = {
  ...makeBlankCardConfig(),
  c1: {
    ...makeBlankCard("c1"),
    cost: {
      ...makeBlankCost(),
      a1: 99,
    },
  },
  c2: {
    ...makeBlankCard("c2"),
    cost: {
      ...makeBlankCost(),
      a1: 2,
      a2: 3,
    },
    grants: [someGrant],
  },
  c3: {
    ...makeBlankCard("c3"),
    grants: [makeAbilityGrant(["a1"]), makeBonusGrant(1)],
  },
};

const invalidAction2 = makeBuyCardAction("c1", "p1");

const invalidAction1 = makeBuyCardAction("c3", "p1");

const action = makeBuyCardAction("c2", "p1");

describe("handleBuyCard", () => {
  it("rejects the purchase if the card is not for sale", () => {
    const result = handleBuyCard(state, invalidAction1, cardConfig);
    if (result.ok) {
      throw new Error("should not be ok");
    }

    expect(result.error).toEqual("not-for-sale");
  });
  it("rejects the purchase if the player cannot afford it", () => {
    const result = handleBuyCard(state, invalidAction2, cardConfig);
    if (result.ok) {
      throw new Error("should not be ok");
    }

    expect(result.error).toEqual("not-enough-coins");
  });

  it("removes the CardId from the table and puts it in the player's playedCards", () => {
    const newStateResult = handleBuyCard(state, action, cardConfig);

    if (!newStateResult.ok) {
      throw new Error("should be ok. Msg: " + newStateResult.error);
    }
    const newState = newStateResult.value;

    expect(newState.cardsForSale).toEqual(["c1"]);
    expect(newState.players.p1.playedCards).toEqual(["c2"]);
  });

  it("grants the player the associated actions", () => {
    const newStateResult = handleBuyCard(state, action, cardConfig);
    if (!newStateResult.ok) {
      throw new Error("should be ok. Msg: " + newStateResult.error);
    }

    const newState = newStateResult.value;

    expect(newState.players.p1.actionGrants).toEqual([someGrant]);
  });

  it("removes the appropriate amount of coins from the player", () => {
    const newStateResult = handleBuyCard(state, action, cardConfig);
    if (!newStateResult.ok) {
      throw new Error("should be ok. Msg: " + newStateResult.error);
    }

    const newState = newStateResult.value;
    expect(newState.players.p1.coins).toEqual(0);
  });

  it("leaves the other player untouched", () => {
    const newStateResult = handleBuyCard(state, action, cardConfig);
    if (!newStateResult.ok) {
      throw new Error("should be ok. Msg: " + newStateResult.error);
    }

    const newState = newStateResult.value;

    expect(newState.players.p2).toEqual(state.players.p2);
  });
  it.todo("handles JokerAbilitys correctly");

  it.only("resolves grants without decision immediatly", () => {
    const action = makeBuyCardAction("c3", "p1");

    const newStateResult = handleBuyCard(state, action, cardConfig);
    if (!newStateResult.ok) {
      throw new Error("should be ok. Msg: " + newStateResult.error);
    }
    const newState = newStateResult.value;

    expect(newState.players.p1.actionGrants).toEqual([]);
    expect(newState.players.p1.abilities.a1).toEqual(3);

    expect(newState.players.p1.bonusPoints).toEqual(1);
  });
});
