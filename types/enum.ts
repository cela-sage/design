type NonEmptyArray<V> = readonly [V, ...V[]];

export function Enum<const T extends Record<string, string>>(
  members: T,
): Readonly<T> & { readonly values: NonEmptyArray<T[keyof T]> } {
  const values = Object.freeze(
    Object.values(members),
  ) as unknown as NonEmptyArray<T[keyof T]>;
  const obj = Object.defineProperties(
    { ...members },
    {
      values: { value: values },
    },
  );
  return Object.freeze(obj) as Readonly<T> & {
    readonly values: NonEmptyArray<T[keyof T]>;
  };
}

export type EnumOf<T extends { values: readonly string[] }> =
  T["values"][number];
