import BN from "bn.js";
import * as unorm from "unorm";
import * as crypto from "crypto";
import { LANG_MNEMONIC_WORD_MAP } from "./constants";
import { BaseHelper } from "./baseHelper";

export class Mnemonic {
  constructor(private cryptoHelper: BFChainCore.CryptoHelperInterface) {}
  private baseHelper = new BaseHelper();
  phrase!: string;

  async fromSeed(seed: Buffer, wordlist: string[]) {
    if (!Buffer.isBuffer(seed)) {
      throw new Error(`Seed must be a Buffer`);
    }

    if (!(this.baseHelper.isString(wordlist) || this.baseHelper.isArray(wordlist))) {
      throw new Error(`Wordlist must be a string or an array`);
    }

    return await this.generateMnemonic(seed, wordlist);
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

  getRandomBuffer(size: number) {
    return crypto.randomBytes(size);
  }

  private async _entropyChecksum(entropy: Buffer) {
    const hash = await this.cryptoHelper.sha256(entropy);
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

  private async _entropy2mnemonic(entropy: Buffer, wordlist: string[]) {
    let bin = "";
    for (let i = 0; i < entropy.length; i++) {
      bin = bin + ("00000000" + entropy[i].toString(2)).slice(-8);
    }

    bin = bin + (await this._entropyChecksum(entropy));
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

  private async _mnemonic(ENT: number, wordlist: string[]) {
    const buf = this.getRandomBuffer(ENT / 8);
    return await this._entropy2mnemonic(buf, wordlist);
  }

  async isValid(mnemonic: string, wordlist?: string[]) {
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
    const buf = Buffer.alloc(nonhash_bits.length / 8);
    for (let i = 0; i < nonhash_bits.length / 8; i++) {
      buf.writeUInt8(parseInt(bin.slice(i * 8, (i + 1) * 8), 2), i);
    }
    const expected_hash_bits = await this._entropyChecksum(buf);
    return expected_hash_bits === hash_bits;
  }

  async generateMnemonic(data?: string | number | Buffer, wordlist?: string[]) {
    // handle data overloading
    let ent = 0;
    let seed = Buffer.from("");
    if (Buffer.isBuffer(data)) {
      seed = data;
      ent = seed.length * 8;
    } else if (this.baseHelper.isString(data)) {
      this.phrase = unorm.nfkd(data);
    } else if (this.baseHelper.isNaturalNumber(data)) {
      ent = data as number;
    } else if (data) {
      throw new Error("Data must be a Buffer, a string or an integer");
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

    if (seed && seed.length > 0) {
      this.phrase = await this._entropy2mnemonic(seed, wordlist);
    }

    // validate phrase and ent
    if (this.phrase && !this.isValid(this.phrase, wordlist)) {
      throw new Error(this.phrase);
    }

    if (ent % 32 !== 0 || ent < 128 || ent > 256) {
      throw new Error("Values must be ENT > 128 and ENT < 256 and ENT % 32 == 0");
    }

    if (!this.phrase) {
      this.phrase = await this._mnemonic(ent, wordlist);
    }
    return this.phrase;
  }
}
