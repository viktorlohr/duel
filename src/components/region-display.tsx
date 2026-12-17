import { useUiState } from "../App";
import { makeChooseAttackRegionAction } from "../factories";
import type { RegionState } from "../types";
import { PLAYER_COLORS, REGION_SYMBOLS } from "./constants";
import { getThisDevicePlayer } from "./utils";

export type RegionDisplayProps = {
  regionState: RegionState;
};

export default function RegionDisplay({ regionState }: RegionDisplayProps) {
  const rId = regionState.regionId;
  const owner = regionState.ownedBy;
  const ownerColor = owner
    ? PLAYER_COLORS[owner]
    : "bg-olive-600 text-gray-200";

  const [state, dispatch] = useUiState();

  const onChooseAttack = () => {
    const action = makeChooseAttackRegionAction(
      getThisDevicePlayer(state),
      rId,
    );
    dispatch(action);
  };

  return (
    <div
      className={`flex flex-col rounded-2xl shadow-2xl p-2 w-30 gap-3 bg-olive-200`}

      onClick={onChooseAttack}
    >
      <div
        className={`${ownerColor} p-1 flex justify-center items-center self-center rounded`}
      >
        {REGION_SYMBOLS[rId]}
      </div>
      <div className="self-center flex gap-1">
        {regionState.attackState &&
          Array.from({ length: regionState.attackState.attackPoints }).map(
            () => (
              <div
                className={`flex gap-2 w-3 h-3 rounded-full ${PLAYER_COLORS[regionState.attackState!.attackedBy]}`}
              ></div>
            ),
          )}
      </div>
    </div>
  );
}
