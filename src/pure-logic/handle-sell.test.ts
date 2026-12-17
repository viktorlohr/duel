import {
  makeBlankPlayer,
  makeBlankPlayers,
  makeBlankState,
  makeBuyCardGrant,
  makeSellCardAction,
} from "../factories";
import type {
  CardId,
  GameError,
  GameState,
  Player,
  PlayerId,
  SellCardAction,
} from "../types";
import { handleSell } from "./handle-sell";

describe("handleSell", () => {
  it("should reject the action if player was not granted to buy/sell card", () => {
    const playerId: PlayerId = "p1";
    const cardForSale: CardId = "c1";
    const cardsForSale: CardId[] = [cardForSale];
    const state: GameState = {
      ...makeBlankState(),
      cardsForSale,
    };
    const action: SellCardAction = makeSellCardAction(cardForSale, playerId);

    const newStateResult = handleSell(state, action);
    if (newStateResult.ok) {
      throw new Error("should not be ok. State: " + newStateResult.value);
    }
    const error = newStateResult.error;

    const expected: GameError = "player-was-not-granted-to-buy-or-sell-card";
    expect(error).toEqual(expected);
  });

  const playerId: PlayerId = "p1";
  const player: Player = {
    ...makeBlankPlayer(playerId),
    actionGrants: [makeBuyCardGrant()],
  };
  const cardForSale: CardId = "c1";
  const cardsForSale: CardId[] = [cardForSale];
  const state: GameState = {
    ...makeBlankState(),
    players: {
      ...makeBlankPlayers(),
      [playerId]: player,
    },
    cardsForSale,
  };
  const action: SellCardAction = makeSellCardAction(cardForSale, playerId);

  const newStateResult = handleSell(state, action);
  if (!newStateResult.ok) {
    throw new Error("should be ok. Msg: " + newStateResult.error);
  }
  const newState = newStateResult.value;

  it("should remove the buy-card grant from the player", () => {
    const newPlayer = newState.players[playerId];

    expect(newPlayer.actionGrants).toEqual([]);
  });
  it("should remove the card from the table", () => {
    const cardsForSale = newState.cardsForSale;

    expect(cardsForSale).toEqual([]);
  });
  it("should put the card on the discarded pile", () => {
    const discardedCards = newState.discardedCards;

    expect(discardedCards).toEqual([cardForSale]);
  });
  it("should add the correct amount of coins to the player", () => {
    const newPlayer = newState.players[playerId];

    expect(newPlayer.coins).toEqual(state.chapter);
  });
});
