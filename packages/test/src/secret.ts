import * as nodejsCrypto from "crypto";
import { BFChainSecret, LANGUAGE_TYPE } from "@bfchain/coretools";

const bfchainSecret = new BFChainSecret(nodejsCrypto.createHash("md5"));

(async () => {
  console.log(await bfchainSecret.generatePassphrase(LANGUAGE_TYPE.JAPANESE));
  const xx =
    "してい　あらすじ　はってん　かいすいよく　たやすい　たいえき　こちょう　ぱそこん　めずらしい　にちようび　おおう　ちるど　すわる　めまい　ふかい　はむかう　せすじ　こうどう　しゅらば　のこる　だいどころ　したぎ　こわもて　めいえん";

  console.log(bfchainSecret.isValidSecret(xx));
})();

class Test {
  aa = 123;

  constructor() {}
}
