function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function removeNullish(
  object: Record<string, unknown>,
): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(object)
      .map(([key, val]) =>
        isRecord(val) ? [key, removeNullish(val)] : [key, val],
      )
      .filter(([_, val]) => {
        if (val == null || val === "" || val === 0) return false;
        if (Array.isArray(val) && val.length === 0) return false;
        if (isRecord(val) && Object.entries(val).length === 0) return false;
        return true;
      }),
  );
}
