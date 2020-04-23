import { Mnemonic, LANG_MNEMONIC_WORD_MAP, LANGUAGES, LANGUAGE_TYPE } from "./helper";

export class BFChainSecret {
  mnemonic = new Mnemonic();
  constructor(private cryptoHelper: BFChainCore.CryptoHelperInterface) {}

  /**
   * 主密码是否合法
   *
   * @param secret
   */
  isValidSecret(secret: string): boolean {
    return this.mnemonic.isValid(secret);
  }

  /**
   * 生成主密码
   *
   * @param lang
   * @param params
   * @param divide
   */
  async generatePassphrase(lang = LANGUAGE_TYPE.ENGLISH, params: any = {}, divide = "@") {
    if (!LANGUAGES.includes(lang)) {
      throw new Error(`Unknown language`);
    }

    let cryptoOptStr = "";
    if (Object.keys(params).length > 0) {
      let optionStr = "";
      for (const key in params) {
        optionStr += params[key];
      }
      cryptoOptStr = await this.cryptoHelper
        .md5()
        .update(optionStr)
        .digest("hex");
      const pattern = /.{4}/g;
      const cryptoArray = cryptoOptStr.match(pattern);
      if (cryptoArray && cryptoArray.length > 0) {
        cryptoOptStr = cryptoArray.join(" ");
      }
      cryptoOptStr += divide;
    }

    this.mnemonic.generateMnemonic(256, LANG_MNEMONIC_WORD_MAP.get(lang));

    const password: string = this.mnemonic.toString();

    return cryptoOptStr + password;
  }
}
