import * as path from "path";
import { myGenesisBlock } from "./helper";
import { BaseHelper, testnet, mainnet } from "./helper";
import { BNID_TYPE, BFChainCore } from "@bfchain/core";
import { CoreHelper } from "@bfchain/coretools-helper-core";
import { BFChainSecret, SECRET_LANGUAGE_TYPE } from "@bfchain/coretools-secret";

const baseHelper = new BaseHelper();
const config = baseHelper.getConfig();
const secretPath = path.resolve(process.cwd(), "./genesisSecrets");
const genesisBlockJsonPath = path.resolve(process.cwd(), "./genesisInfosJson");

export class GenerateGenesisBlock {
  private __netType = "testnet";
  private __useLocalSecret = true;
  private __randomMagic = false;
  private __beginEpochTime!: number;
  private __tpowOfWorkExemptionBlocks!: number;
  private __secretLanguage = SECRET_LANGUAGE_TYPE.ENGLISH;
  private __saveToFile = false;
  private __baseData = testnet;

  private __bfchainCore!: BFChainCore;
  private __bfchainSecret!: BFChainSecret;

  private __genesisSecret!: string;
  private __delegatesSecret!: string[];

  private __coreHelper = new CoreHelper();

  constructor(options?: BFChainCoreTools.GenerateBlockConfigOptins) {
    if (options) {
      const {
        bnidType,
        useLocalSecret,
        randomMagic,
        secretLanguage,
        genesisSecret,
        genesisDelegatesSecret,
        saveToFile,
        beginEpochTime,
        tpowOfWorkExemptionBlocks,
      } = options;
      bnidType === BNID_TYPE.MAINNET && (this.__netType = "mainnet");
      useLocalSecret !== undefined && (this.__useLocalSecret = useLocalSecret);
      randomMagic !== undefined && (this.__randomMagic = randomMagic);
      secretLanguage !== undefined && (this.__secretLanguage = secretLanguage);
      saveToFile !== undefined && (this.__saveToFile = saveToFile);
      genesisSecret !== undefined && (this.__genesisSecret = genesisSecret);
      genesisDelegatesSecret && (this.__delegatesSecret = genesisDelegatesSecret);
      beginEpochTime && (this.__beginEpochTime = beginEpochTime);
      tpowOfWorkExemptionBlocks && (this.__tpowOfWorkExemptionBlocks = tpowOfWorkExemptionBlocks);

      if (this.__useLocalSecret && genesisSecret === undefined) {
        this.__genesisSecret = config.genesisSecret;
      }

      if (
        this.__useLocalSecret &&
        (!genesisDelegatesSecret || (genesisDelegatesSecret && genesisDelegatesSecret.length === 0))
      ) {
        this.__delegatesSecret = config.delegatesSecret;
      }
    }

    if (this.__netType === "mainnet") {
      this.__baseData = mainnet;
    }

    if (this.__randomMagic) {
      this.__baseData.magic = baseHelper.getRandomMagic();
    }
    if (this.__beginEpochTime !== undefined) {
      this.__baseData.beginEpochTime = this.__beginEpochTime;
    }
    if (this.__tpowOfWorkExemptionBlocks !== undefined) {
      this.__baseData.tpowOfWorkExemptionBlocks = this.__tpowOfWorkExemptionBlocks;
    }

    const { forgeInterval, maxTPSPerBlock } = this.__baseData;

    this.__baseData.maxApplyAndConfirmedBlockHeightDiff = (3600 * 24 * 30) / forgeInterval;

    this.__baseData.maxVotesPerBlock = maxTPSPerBlock * forgeInterval;
  }

  private async genesisSecret() {
    if (this.__genesisSecret === undefined) {
      this.__genesisSecret = await this.bfchainSecret.generatePassphrase(this.__secretLanguage);
    }
    return this.__genesisSecret;
  }

  private async delegatesSecret() {
    if (!this.__delegatesSecret) {
      this.__delegatesSecret = [] as any;
    }
    const {
      __baseData: baseData,
      __secretLanguage: secretLanguage,
      __delegatesSecret: _delegatesSecret,
    } = this;
    const { delegates } = baseData;
    if (_delegatesSecret.length > delegates) {
      return _delegatesSecret.slice(0, delegates);
    }
    if (_delegatesSecret.length < delegates) {
      const genesisSecret = await this.genesisSecret();
      do {
        const newSecret = await this.bfchainSecret.generatePassphrase(secretLanguage);
        if (newSecret !== genesisSecret) {
          _delegatesSecret[_delegatesSecret.length] = newSecret;
        }
        if (_delegatesSecret.length === delegates) {
          break;
        }
      } while (true);
    }
    return this.__delegatesSecret;
  }

  get bfchainCore() {
    if (!this.__bfchainCore) {
      this.__bfchainCore = this.__coreHelper.getBFChainCoreFactory(this.__netType, {
        version: 1,
        asset: {
          genesisAsset: this.__baseData,
        },
      } as any);
    }
    return this.__bfchainCore;
  }

  get bfchainSecret() {
    if (!this.__bfchainSecret) {
      this.__bfchainSecret = new BFChainSecret(this.bfchainCore.cryptoHelper);
    }
    return this.__bfchainSecret;
  }

  /**
   * 生成创世块
   *
   */
  async generateGenesisBlock(
    baseData = this.__baseData,
    blockPerRound?: number,
    forgeInterval?: number,
    beginEpochTime?: number,
    tpowOfWorkExemptionBlocks?: number,
    maxVotesPerBlock?: number,
    autoCalcMaxVotesPerBlock = true,
  ) {
    baseData.magic = this.__baseData.magic;
    blockPerRound && (baseData.blockPerRound = blockPerRound);
    if (forgeInterval !== undefined) {
      baseData.forgeInterval = forgeInterval;
      baseData.maxApplyAndConfirmedBlockHeightDiff = (3600 * 24 * 30) / forgeInterval;
    }
    if (beginEpochTime !== undefined) {
      baseData.beginEpochTime = beginEpochTime;
    }
    if (tpowOfWorkExemptionBlocks !== undefined) {
      baseData.tpowOfWorkExemptionBlocks = tpowOfWorkExemptionBlocks;
    }
    if (maxVotesPerBlock !== undefined) {
      baseData.maxVotesPerBlock = maxVotesPerBlock;
    } else {
      if (autoCalcMaxVotesPerBlock) {
        baseData.maxVotesPerBlock = baseData.maxTPSPerBlock * baseData.forgeInterval;
      }
    }
    this.__baseData = baseData;
    const { __secretLanguage: secretLanguage, bfchainCore } = this;

    await bfchainCore.patchInstaller.changeHeight(Number.MAX_SAFE_INTEGER);

    const genesisSecret = await this.genesisSecret();
    const delegatesSecret = await this.delegatesSecret();
    const { genesisBlock, allAccount } = await myGenesisBlock.generateGenesisBlock(
      {
        genesisSecret,
        delegatesSecret,
        lang: secretLanguage,
      },
      baseData,
      bfchainCore,
    );
    console.log("创建新的创世块完成");
    if (this.__saveToFile) {
      myGenesisBlock.saveGenesisBlock(genesisBlockJsonPath);
      console.log(`写入创世块完成, ${genesisBlockJsonPath}`);
      myGenesisBlock.saveAllAccounts(secretPath);
      console.log(`写入私钥信息完成, ${secretPath}`);
    }
    return { genesisBlock, allAccount };
  }
}
