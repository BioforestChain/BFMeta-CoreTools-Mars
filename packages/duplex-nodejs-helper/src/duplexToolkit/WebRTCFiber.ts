import { WebRtcFiberBase } from "./_WebRTCFiber";
import { SCHEME_ENTER_POINT_TYPE, FiberErrorEvent } from "@bfchain/duplex";
import { ERROR_LIST } from "@bfchain/core";
import { DuplexExceptionGenerator } from "@bfchain/duplex-exception";
const { AbortException, ArgumentFormatException } = DuplexExceptionGenerator("demo", "WebRTCFiber");

export class WebRtcAnswerFiber extends WebRtcFiberBase {
    constructor(
        sourcePool: BFChainDuplex.Pool,
        enterPoint: BFChainDuplex.Model.EnterPointSchemeJSON,
        peerConnection: RTCPeerConnection,
        dataChannel: RTCDataChannel
    ) {
        super(sourcePool, enterPoint);

        if (this.enterPoint.type !== SCHEME_ENTER_POINT_TYPE.WEBRTC_ANSWER) {
            throw new ArgumentFormatException();
        }

        this._init = this._doAnswerConnect(this.enterPoint.getWebRTCAnswerArguments(), peerConnection, dataChannel);
    }
    afterInit() {
        return this._init;
    }
    private _init: ReturnType<WebRtcAnswerFiber["_doAnswerConnect"]>;

    /**作为 WebRTC 中接收到 answer 的一方来建立连接 */
    private async _doAnswerConnect(
        args: BFChainDuplex.Model.EnterPointArguments.WebRTCAnswerJSON,
        peerConnection: RTCPeerConnection,
        dataChannel: RTCDataChannel
    ) {
        try {
            this._peerConnection = peerConnection;
            this._dataChannelHanlder(dataChannel);

            await peerConnection.setRemoteDescription(new RTCSessionDescription({ type: "answer", sdp: args.answerSdp }));
        } catch (err) {
            this.emit("error", new FiberErrorEvent(err, this));
        }
    }
}

export class WebRtcOfferFiber extends WebRtcFiberBase {
    constructor(sourcePool: BFChainDuplex.Pool, enterPoint: BFChainDuplex.Model.EnterPointSchemeJSON, filber: BFChainDuplex.Fiber, connectionId: number) {
        super(sourcePool, enterPoint);
        if (this.enterPoint.type !== SCHEME_ENTER_POINT_TYPE.WEBRTC_OFFER) {
            throw new ArgumentFormatException();
        }
        this._init = this._doOfferConnect(this.enterPoint.getWebRTCOfferArguments(), filber, connectionId);
    }
    afterInit() {
        return this._init;
    }
    private _init: ReturnType<WebRtcOfferFiber["_doOfferConnect"]>;

    /**作为 WebRTC 中接收到 offer 的一方来建立连接 */
    private async _doOfferConnect(args: BFChainDuplex.Model.EnterPointArguments.WebRTCOfferJSON, filber: BFChainDuplex.Fiber, connectionId: number) {
        try {
            const peerConnection = (this._peerConnection = new RTCPeerConnection({
                iceServers: args.iceServers,
            }));
            /**
             * 数据管道
             */
            const ondatachannel = (ev: RTCDataChannelEvent) => {
                peerConnection.removeEventListener("datachannel", ondatachannel);
                this._dataChannelHanlder(ev.channel);
            };
            peerConnection.addEventListener("datachannel", ondatachannel);
            /// 设置 offer sdp
            await peerConnection.setRemoteDescription(
                new RTCSessionDescription({
                    type: "offer",
                    sdp: args.offerSdp,
                })
            );
            /**
             * 返回answer
             */
            await peerConnection.setLocalDescription(await peerConnection.createAnswer());
            // /// 等待两个节点协商通讯完毕
            // await new Promise<void>((reslove, reject) => {
            //   const onicecandidate = (ev: RTCPeerConnectionIceEvent) => {
            //     if (!ev.candidate) {
            //       reslove();
            //       /// 只有交换完毕的时候，candidate才会为空，这时候可以把 localDescription 作为anwser返回了
            //       gc();
            //     }
            //   };

            //   const onicecandidateerror = (ev: RTCPeerConnectionIceErrorEvent) => {
            //     reject(ev);
            //     gc();
            //   };
            //   const gc = () => {
            //     peerConnection.removeEventListener('icecandidate', onicecandidate);
            //     peerConnection.removeEventListener('icecandidateerror', onicecandidateerror);
            //   };
            //   peerConnection.addEventListener('icecandidate', onicecandidate);
            //   peerConnection.addEventListener('icecandidateerror', onicecandidateerror);
            // });
            const answer = peerConnection.localDescription;
            if (!answer) {
                throw new AbortException(ERROR_LIST.SHOULD_NOT_BE, {
                    to_compare_prop: "sdp",
                    to_target: "answer",
                    be_compare_prop: "undefined",
                    function: "addChainChannelFromUid",
                });
            }
            return answer;
        } catch (err) {
            this.emit("error", new FiberErrorEvent(err, this));
        }
    }
}
