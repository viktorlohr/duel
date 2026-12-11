import { err } from "../result";
import type {
  BuyCardAction,
  CardConfig,
  Cost,
  GameResult,
  GameState,
  Player,
} from "../types";

export function handleBuyCard(
  state: GameState,
  action: BuyCardAction,
  cardConfig: CardConfig,
): GameResult {
  return err("not-implemented");
}

function canAfford(player: Player, cost: Cost) {
  const abilityKeys = Object.keys(player.abilities) as AbilityId[];
}
