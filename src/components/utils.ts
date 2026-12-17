import type { GameState, PlayerId } from "../types";

// Placeholder function; will not depend on game state but device later
export function getThisDevicePlayer(state: GameState): PlayerId {
  return state.currPlayerId;
}
