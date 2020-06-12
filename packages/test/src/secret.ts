import { BFChainSecret, SECRET_LANGUAGE_TYPE, NodeJsCryptoHelper } from "@bfchain/coretools";

const bfchainSecret = new BFChainSecret(NodeJsCryptoHelper);

(async () => {
  // console.log(await bfchainSecret.generatePassphrase(SECRET_LANGUAGE_TYPE.JAPANESE, { remark: "123" }));
  // console.log(await bfchainSecret.generatePassphrase(SECRET_LANGUAGE_TYPE.JAPANESE, { remark: "456" }));
  // const xx =
  //   "qqq@してい　あらすじ　はってん　かいすいよく　たやすい　たいえき　こちょう　ぱそこん　めずらしい　にちようび　おおう　ちるど　すわる　めまい　ふかい　はむかう　せすじ　こうどう　しゅらば　のこる　だいどころ　したぎ　こわもて　めいえん";

  // console.log(await bfchainSecret.isValidSecret(xx));
  for (let i = 0; i < 10; i++) {
    console.log(await bfchainSecret.generatePassphrase(SECRET_LANGUAGE_TYPE.JAPANESE));
  }
})();
