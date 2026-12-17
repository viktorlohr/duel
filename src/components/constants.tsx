import {
  Flame,
  HatGlasses,
  Mountain,
  Shield,
  Sprout,
  MountainSnow,
  Coins,
  Trees,
} from "lucide-react";
import type { CostKey, PlayerId, RegionId } from "../types";
import type { ReactNode } from "react";

export const PLAYER_COLORS: Record<PlayerId, string> = {
  p1: "bg-black text-white",
  p2: "bg-white text-black",
};

export const COST_SYMBOLS: Record<CostKey, ReactNode> = {
  coins: (
    <span className="flex justify-center p-2 bg-amber-400 text-white rounded-full shadow">
      <Coins />
    </span>
  ),
  a1: (
    <span className="flex justify-center p-2 bg-cyan-500 text-white rounded-full shadow">
      <Shield />
    </span>
  ),
  a2: (
    <span className="flex justify-center p-2 bg-slate-500 text-white rounded-full shadow">
      <HatGlasses />
    </span>
  ),
  a3: (
    <span className="flex justify-center p-2 bg-orange-500 text-white rounded-full shadow">
      <Flame />
    </span>
  ),
};
export const REGION_SYMBOLS: Record<RegionId, ReactNode> = {
  r1: <MountainSnow />,
  r2: <Sprout />,
  r3: <Trees />,
  // r5: <Snow />,
  // r4: <Volcano />,
};
