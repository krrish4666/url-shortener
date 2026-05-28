import { BASE62_CHARACTERS, SHORT_CODE_LENGTH } from "./constants";

export function generateShortCode(length = SHORT_CODE_LENGTH) {
  const randomValues = new Uint32Array(length);
  crypto.getRandomValues(randomValues);

  return Array.from(randomValues, (value) => {
    return BASE62_CHARACTERS[value % BASE62_CHARACTERS.length];
  }).join("");
}
