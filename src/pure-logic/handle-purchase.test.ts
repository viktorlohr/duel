import type { BuyCardAction, CardConfig, GameState } from "../types";
import {
  someGrant,
  blankCardConfig,
  blankCost,
  blankState,
  makeBlankCard,
} from "../test/blank-game-data";
import { handleBuyCard } from "./handle-purchase";

const state: GameState = {
  ...blankState,
  currPlayerId: "p1",
  cardsForSale: ["c1", "c2", "c3"],
  players: {
    ...blankState.players,
    p1: {
      ...blankState.players.p1,
      coins: 2,
      abilities: {
        a1: 2,
        a2: 1,
        a3: 0,
      },
    },
  },
};

const cardConfig: CardConfig = {
  ...blankCardConfig,
  c1: {
    ...makeBlankCard("c1"),
    cost: {
      ...blankCost,
      a1: 99,
    },
  },
  c2: {
    ...makeBlankCard("c2"),
    cost: {
      ...blankCost,
      a1: 2,
      a2: 3,
    },
    grants: [someGrant],
  },
  c3: {
    ...makeBlankCard("c3"),
    grants: [
      { kind: "grant-abilities", abilityIds: ["a1"] },
      { kind: "grant-bonus", bonusPoints: 1 },
    ],
  },
};

const invalidAction2: BuyCardAction = {
  performedBy: "p1",
  kind: "buy-card",
  cardId: "c1",
};

const invalidAction1: BuyCardAction = {
  performedBy: "p1",
  kind: "buy-card",
  cardId: "c3",
};

const action: BuyCardAction = {
  performedBy: "p1",
  kind: "buy-card",
  cardId: "c2",
};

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
    const action: BuyCardAction = {
      performedBy: "p1",
      kind: "buy-card",
      cardId: "c3",
    };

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
