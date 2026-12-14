import {
  Flame,
  HatGlasses,
  Mountain,
  Shield,
  Sprout,
  MountainSnow,
  Coins,
} from "lucide-react";
import type { CostKey, RegionId } from "../types";
import type { ReactNode } from "react";

export const costSymbols: Record<CostKey, ReactNode> = {
  coins: <Coins />,
  a1: <Shield />,
  a2: <HatGlasses />,
  a3: <Flame />,
};
export const regionSymbols: Record<RegionId, ReactNode> = {
  r1: <MountainSnow />,
  r2: <Sprout />,
  r3: <Mountain />,
  // r5: <Snow />,
  // r4: <Volcano />,
};
