declare namespace BFChainCoreTools {
    namespace DuplexNodeJsHelper {
        interface DuplexServerInterface<T> {
            source?: import("@bfchain/util").PromiseOut<T>;
            startServer(): Promise<T>;
        }
        interface DuplexWebRTCStunServerInterface extends DuplexServerInterface<BFChainDuplex.Model.PeerSTUNServiceInfoJSON[]> {
        }
        type WebSocketServerJSON = {
            uri: string;
            protocols?: string | string[];
        };
        type PeerScanInterfaceStatus = Partial<BFChainDuplex.Model.INTERFACESTATUSJSON>;
        interface ChainChannelPC extends BFChainCore.ChainChannel {
            readonly mid: number;
            isVerifySuccess: boolean;
            enable: boolean;
            address: string;
            toDuplexca(): BFChainDuplex.Duplexca | undefined;
            forceDuplexca(): BFChainDuplex.Duplexca;
            checkBlockSignature(signature: string): Promise<void>;
        }
        interface ChainChannelWithOriginModel {
            delay: number;
            height: number;
            lastUpdateTime: number;
            lastUpdateTimestamp: number;
            chainChannel: ChainChannelPC;
        }
        type PeerScannerEvents = {
            startScan: [];
            finishScan: [];
            connectedPeer: [{
                peer: ChainChannelWithOriginModel;
                verifySuccess: boolean;
            }];
            removePeer: [ChainChannelWithOriginModel];
            checkPeer: [ChainChannelWithOriginModel];
            bootstrapPeerFilter: [];
        };
        type PeerScanEventModel = {
            onNewTransactionCome: [import("@bfchain/core").Transaction];
            onNewBlockCome: [BFChainCore.NewBlockArgJSON];
        };
    }
}
