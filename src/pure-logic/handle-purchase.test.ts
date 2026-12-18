import type { CardConfig, GameState } from "../types";
import {
  makeBlankCard,
  makeBlankCardConfig,
  makeBlankCost,
  makeBlankPlayer,
  makeBlankState,
  makeDecisionGrant,
  makeBuyCardAction,
  makeBlankPlayers,
  makeBonusGrant,
  makeAbilityGrant,
  makeBlankAbilites,
  makeBuyCardGrant,
} from "../factories";
import { handleBuyCard } from "./handle-purchase";

const state: GameState = {
  ...makeBlankState(),
  currPlayerId: "p1",
  cardsForSale: ["c1", "c2"],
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
      actionGrants: [makeBuyCardGrant()],
    },
  },
};

const someGrant = makeDecisionGrant([]);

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
};

const invalidAction2 = makeBuyCardAction("c1", "p1");

const invalidAction1 = makeBuyCardAction("c3", "p1");

const action = makeBuyCardAction("c2", "p1");

describe("handleBuyCard", () => {
  it("rejects the purchase if the player was not granted to buy a card", () => {
    const result = handleBuyCard(
      { ...makeBlankState(), cardsForSale: ["c1"] },
      makeBuyCardAction("c1", "p1"),
      makeBlankCardConfig(),
    );
    if (result.ok) {
      throw new Error("should not be ok");
    }

    expect(result.error).toEqual("player-was-not-granted-to-buy-or-sell-card");
  });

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

  it("removes a buy-card grant from the player", () => {
    const action = makeBuyCardAction("c1", "p1");
    const cardConfig = makeBlankCardConfig();
    const state: GameState = {
      ...makeBlankState(),
      cardsForSale: ["c1"],
      players: {
        ...makeBlankPlayers(),
        p1: {
          ...makeBlankPlayer("p1"),
          actionGrants: [makeBuyCardGrant()],
        },
      },
    };
    const newStateResult = handleBuyCard(state, action, cardConfig);

    if (!newStateResult.ok) {
      throw new Error("should be ok. Msg: " + newStateResult.error);
    }
    const newState = newStateResult.value;

    expect(newState.players.p1.actionGrants).toEqual([]);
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
  // TODO: Add the other "immediate grant kinds" when they are implemented
  it("resolves grants without decision immediatley", () => {
    const state: GameState = {
      ...makeBlankState(),
      cardsForSale: ["c1"],
      players: {
        ...makeBlankPlayers(),
        p1: {
          ...makeBlankPlayer("p1"),
          abilities: {
            ...makeBlankAbilites(),
            a1: 1,
          },
          bonusPoints: 1,
          actionGrants: [makeBuyCardGrant()],
        },
      },
    };
    const cardConfig = {
      ...makeBlankCardConfig(),
      c1: {
        ...makeBlankCard("c1"),
        grants: [makeBonusGrant(1), makeAbilityGrant(["a1", "a1"])],
      },
    };
    const action = makeBuyCardAction("c1", "p1");

    const newStateResult = handleBuyCard(state, action, cardConfig);
    if (!newStateResult.ok) {
      throw new Error("should be ok. Msg: " + newStateResult.error);
    }
    const newState = newStateResult.value;

    expect(newState.players.p1.actionGrants).toEqual([]);
    expect(newState.players.p1.abilities.a1).toEqual(3);

    expect(newState.players.p1.bonusPoints).toEqual(2);
  });

  it.todo("handles JokerAbilitys correctly");
});
