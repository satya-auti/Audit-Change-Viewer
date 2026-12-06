
export function isPlainObject(
  value: unknown
): value is Record<string, unknown> {

  if (
    value === null ||
    typeof value !== 'object' ||
    Array.isArray(value)
  ) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return (
    prototype === Object.prototype ||
    prototype === null
  );
}

export function isValidDate(value: unknown): value is Date {

  return (
    value instanceof Date &&
    !Number.isNaN(value.getTime())
  );
}

export function areEqual(
  first: unknown,
  second: unknown
): boolean {

  if (Object.is(first, second)) {
    return true;
  }

  if (
    first instanceof Date &&
    second instanceof Date
  ) {
    return first.getTime() === second.getTime();
  }

  if (first instanceof Date || second instanceof Date) {
    return false;
  }

  if (Array.isArray(first) && Array.isArray(second)) {

    return (
      first.length === second.length &&
      first.every((item, index) =>
        areEqual(item, second[index])
      )
    );
  }

  if (
    isPlainObject(first) &&
    isPlainObject(second)
  ) {

    const firstKeys = Object.keys(first);
    const secondKeys = Object.keys(second);

    return (
      firstKeys.length === secondKeys.length &&
      firstKeys.every(key =>
        Object.prototype.hasOwnProperty.call(second, key) &&
        areEqual(first[key], second[key])
      )
    );
  }

  return false;
}

export function getValueByPath(
  object: unknown,
  path: string
): unknown {

  return path.split('.').reduce<unknown>((current, key) => {

    if (
      current === null ||
      current === undefined ||
      !isPlainObject(current)
    ) {
      return undefined;
    }

    return current[key];

  }, object);
}
