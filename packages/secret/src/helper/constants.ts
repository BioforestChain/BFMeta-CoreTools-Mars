import { CHINESE, JAPANESE, SPANISH, ITALIAN, FRENCH, ENGLISH } from "../words";

export enum LANGUAGE_TYPE {
  CHINESE = "cn",
  JAPANESE = "jp",
  SPANISH = "sp",
  ITALIAN = "it",
  FRENCH = "fr",
  ENGLISH = "en",
}

export const LANGUAGES = [
  LANGUAGE_TYPE.CHINESE,
  LANGUAGE_TYPE.JAPANESE,
  LANGUAGE_TYPE.SPANISH,
  LANGUAGE_TYPE.ITALIAN,
  LANGUAGE_TYPE.FRENCH,
  LANGUAGE_TYPE.ENGLISH,
];

export const LANG_MNEMONIC_WORD_MAP = new Map<string, string[]>([
  ["cn", CHINESE],
  ["jp", JAPANESE],
  ["sp", SPANISH],
  ["it", ITALIAN],
  ["fr", FRENCH],
  ["en", ENGLISH],
]);
