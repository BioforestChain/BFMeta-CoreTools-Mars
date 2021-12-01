import {
  Mnemonic,
  SECRET_LANGUAGE_WORDS_MAP,
  SECRET_LANGUAGES,
  SECRET_LANGUAGE_TYPE,
} from "./helper";

export class BFChainSecret {
  private __cryptoHelper: BFChainCore.CryptoHelperInterface;
  private __mnemonic: Mnemonic;

  constructor(cryptoHelper: BFChainCore.CryptoHelperInterface) {
    this.__cryptoHelper = cryptoHelper;
    this.__mnemonic = new Mnemonic(this.__cryptoHelper);
  }

  /**
   * 主密码是否合法
   *
   * @param secret
   */
  async isValidSecret(secret: string) {
    return await this.__mnemonic.isValid(secret);
  }

  /**
   * 生成主密码
   *
   * @param lang
   * @param params
   * @param divide
   */
  async generatePassphrase(lang = SECRET_LANGUAGE_TYPE.ENGLISH, params: any = {}, divide = "@") {
    if (!SECRET_LANGUAGES.includes(lang)) {
      throw new Error(`Unknown language`);
    }

    let cryptoOptStr = "";
    if (Object.keys(params).length > 0) {
      let optionStr = "";
      for (const key in params) {
        optionStr += params[key];
      }
      cryptoOptStr = await this.__cryptoHelper.md5().update(optionStr).digest("hex");
      const pattern = /.{4}/g;
      const cryptoArray = cryptoOptStr.match(pattern);
      if (cryptoArray && cryptoArray.length > 0) {
        cryptoOptStr = cryptoArray.join(" ");
      }
      cryptoOptStr += divide;
    }

    const password = await this.__mnemonic.generateMnemonic(
      256,
      SECRET_LANGUAGE_WORDS_MAP.get(lang),
    );

    return cryptoOptStr + password;
  }
}
