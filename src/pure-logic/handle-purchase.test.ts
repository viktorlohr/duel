import type { CardConfig, GameState } from "../types";
import {
  someGrant,
  blankCardConfig,
  blankCost,
  blankState,
  makeBlankCard,
} from "../test/blank-game-data";

const state: GameState = {
  ...blankState,
  currentPlayer: "p1",
  cardsForSale: ["c1", "c2"],
  players: {
    ...blankState.players,
    p1: {
      ...blankState.players.p1,
      coins: 1,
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
      a1: 2,
      a2: 3,
    },
    grants: [someGrant],
  },
};

describe("handleBuyCard", () => {
  it("rejects the purchase if the player cannot afford it");
  it.todo(
    "removes the CardId from the table and puts it in the player's playedCards",
  );
  it.todo("grants the player the associated actions");
  it.todo("leaves the other player untouched");
  it.todo("handles JokerAbilitys correctly");
});
