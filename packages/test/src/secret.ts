import { BFChainSecret, LANGUAGE_TYPE, NodeJsCryptoHelper } from "@bfchain/coretools";

const bfchainSecret = new BFChainSecret(NodeJsCryptoHelper);

(async () => {
  console.log(await bfchainSecret.generatePassphrase(LANGUAGE_TYPE.JAPANESE, { remark: "123" }));
  console.log(await bfchainSecret.generatePassphrase(LANGUAGE_TYPE.JAPANESE, { remark: "456" }));
  const xx =
    "してい　あらすじ　はってん　かいすいよく　たやすい　たいえき　こちょう　ぱそこん　めずらしい　にちようび　おおう　ちるど　すわる　めまい　ふかい　はむかう　せすじ　こうどう　しゅらば　のこる　だいどころ　したぎ　こわもて　めいえん";

  console.log(bfchainSecret.isValidSecret(xx));
})();

class Test {
  aa = 123;

  constructor() {}
}
