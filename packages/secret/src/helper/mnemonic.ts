import * as bitcore from "bitcore-lib";
import * as unorm from "unorm";
import { pbkdf2 } from "./pbkdf2";
import { CHINESE, JAPANESE, SPANISH, ITALIAN, FRENCH, ENGLISH } from "../words";

const BN /* : new () => crypto.BN */ = bitcore.crypto.BN;
const _ = bitcore.deps._;
const Hash = bitcore.crypto.Hash;
const Random = bitcore.crypto.Random;

const $ = bitcore.util.preconditions;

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

export class Mnemonic {
  phrase!: string;

  private fromSeed(seed: Buffer, wordlist: string[]) {
    $.checkArgument(Buffer.isBuffer(seed), "seed must be a Buffer.");
    $.checkArgument(
      _.isArray(wordlist) || _.isString(wordlist),
      "wordlist must be a string or an array.",
    );
    return this.generateMnemonic(seed, wordlist);
  }

  private toSeed(passphrase?: string) {
    passphrase = passphrase || "";
    return pbkdf2(unorm.nfkd(this.phrase), unorm.nfkd("mnemonic" + passphrase), 2048, 64);
  }

  toHDPrivateKey(passphrase: string, network: string[]) {
    const seed = this.toSeed(passphrase);
    return bitcore.HDPrivateKey.fromSeed(seed, network);
  }

  toString() {
    return this.phrase;
  }

  inspect() {
    return `<Mnemonic: ${this.toString()} >`;
  }

  private _getDictionary(mnemonic?: string) {
    if (!mnemonic) {
      return undefined;
    }
    for (const [name, dict] of LANG_MNEMONIC_WORD_MAP) {
      if (this._belongsToWordlist(mnemonic, dict)) {
        return dict;
      }
    }
    return undefined;
  }

  private _belongsToWordlist(mnemonic: string, wordlist: string[]) {
    const words = unorm.nfkd(mnemonic).split(" ");
    for (let i = 0; i < words.length; i++) {
      const ind = wordlist.indexOf(words[i]);
      if (ind < 0) return false;
    }
    return true;
  }

  private _mnemonic(ENT: number, wordlist: string[]) {
    const buf = Random.getRandomBuffer(ENT / 8);
    return this._entropy2mnemonic(buf, wordlist);
  }

  private _entropy2mnemonic(entropy: Buffer, wordlist: string[]) {
    let bin = "";
    for (let i = 0; i < entropy.length; i++) {
      bin = bin + ("00000000" + entropy[i].toString(2)).slice(-8);
    }

    bin = bin + this._entropyChecksum(entropy);
    if (bin.length % 11 !== 0) {
      throw new Error(bin);
    }

    const mnemonic = [];
    for (let i = 0; i < bin.length / 11; i++) {
      const wi = parseInt(bin.slice(i * 11, (i + 1) * 11), 2);
      mnemonic.push(wordlist[wi]);
    }

    let ret = "";
    if (wordlist === LANG_MNEMONIC_WORD_MAP.get("jp")) {
      ret = mnemonic.join("\u3000");
    } else {
      ret = mnemonic.join(" ");
    }

    return ret;
  }

  private _entropyChecksum(entropy: Buffer) {
    const hash = Hash.sha256(entropy);
    const bits = entropy.length * 8;
    const cs = bits / 32;

    let hashbits: string = new BN(hash.toString("hex"), 16).toString(2);

    // zero pad the hash bits
    while (hashbits.length % 256 !== 0) {
      hashbits = "0" + hashbits;
    }

    const checksum = hashbits.slice(0, cs);

    return checksum;
  }

  isValid(mnemonic: string, wordlist?: string[]) {
    mnemonic = unorm.nfkd(mnemonic);
    wordlist = wordlist || this._getDictionary(mnemonic);

    if (!wordlist) {
      return false;
    }

    const words = mnemonic.split(" ");
    let bin = "";
    for (let i = 0; i < words.length; i++) {
      const ind = wordlist.indexOf(words[i]);
      if (ind < 0) return false;
      bin = bin + ("00000000000" + ind.toString(2)).slice(-11);
    }

    const cs = bin.length / 33;
    const hash_bits = bin.slice(-cs);
    const nonhash_bits = bin.slice(0, bin.length - cs);
    const buf = new Buffer(nonhash_bits.length / 8);
    for (let i = 0; i < nonhash_bits.length / 8; i++) {
      buf.writeUInt8(parseInt(bin.slice(i * 8, (i + 1) * 8), 2), i);
    }
    const expected_hash_bits = this._entropyChecksum(buf);
    return expected_hash_bits === hash_bits;
  }

  generateMnemonic(data?: string | number | Buffer, wordlist?: string[]) {
    // handle data overloading
    let ent = 0;
    let seed = Buffer.from("");
    if (Buffer.isBuffer(data)) {
      seed = data;
      ent = seed.length * 8;
    } else if (_.isString(data)) {
      this.phrase = unorm.nfkd(data);
    } else if (_.isNumber(data)) {
      ent = data as number;
    } else if (data) {
      throw new bitcore.errors.InvalidArgument("data", "Must be a Buffer, a string or an integer");
    }
    ent = ent || 128;

    // check and detect wordlist
    wordlist = wordlist || this._getDictionary(this.phrase);
    if (this.phrase && !wordlist) {
      throw new Error(this.phrase);
    }

    const defaultDirt = LANG_MNEMONIC_WORD_MAP.get("en");
    if (!defaultDirt) {
      throw new Error(defaultDirt);
    }

    wordlist = wordlist || defaultDirt;

    if (seed) {
      this.phrase = this._entropy2mnemonic(seed, wordlist);
    }

    // validate phrase and ent
    if (this.phrase && !this.isValid(this.phrase, wordlist)) {
      throw new Error(this.phrase);
    }

    if (ent % 32 !== 0 || ent < 128 || ent > 256) {
      throw new Error("Values must be ENT > 128 and ENT < 256 and ENT % 32 == 0");
    }

    this.phrase = this.phrase || this._mnemonic(ent, wordlist);
  }
}
