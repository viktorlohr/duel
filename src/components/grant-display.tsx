import { ArrowLeft, ArrowRight, Circle, HandCoins, Sword } from "lucide-react";
import type { ActionGrant } from "../types";
import { COST_SYMBOLS, REGION_SYMBOLS } from "./constants";

export type GrantDisplayProps = {
  grant: ActionGrant;
};

export default function GrantDisplay({ grant }: GrantDisplayProps) {
  switch (grant.kind) {
    case "grant-attack":
      return (
        <div className="flex gap-1 items-center">
          <span>{REGION_SYMBOLS[grant.possibleRegions[0]]}</span>
          <span>
            <ArrowLeft />
          </span>
          <span className="flex rounded-2xl p-2 shadow-xl bg-red-600 text-white">
            {Array.from({ length: grant.attackPoints }).map(() => (
              <Sword />
            ))}
          </span>
          <span>
            <ArrowRight />
          </span>
          <span>{REGION_SYMBOLS[grant.possibleRegions[1]]}</span>
        </div>
      );
    case "grant-bonus":
      return (
        <div className="flex gap-1">
          {Array.from({ length: grant.bonusPoints }).map(() => (
            <span className="rounded-full shadow-xl p-2 bg-sky-600 text-white">
              <Circle />
            </span>
          ))}
        </div>
      );
    case "grant-abilities":
      return (
        <div className="flex gap-1 ">
          {grant.abilityIds.map((abilityId) => COST_SYMBOLS[abilityId])}
        </div>
      );
    case "buy-card":
      return (
        <div>
          <HandCoins />
        </div>
      );
    default:
      return JSON.stringify(grant);
  }
}
