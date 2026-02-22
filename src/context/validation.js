export function isNonEmptyString(str) {
  return typeof str === 'string' && str.trim().length > 0;
}

export function noDuplicate(arr, value, key = 'name') {
  return !arr.some(
    (item) => item[key].trim().toLowerCase() === value.trim().toLowerCase()
  );
}
