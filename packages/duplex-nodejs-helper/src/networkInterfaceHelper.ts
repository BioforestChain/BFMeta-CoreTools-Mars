import * as os from "node:os";
import { Injectable, ModuleStroge } from "@bfchain/util";

@Injectable("bfchain-pc:network-interface-helper")
export class NetworkInterfaceHelper {
  constructor(protected moduleMap: ModuleStroge) {
    this.reset();
  }
  reset(
    custom_mac: string | undefined = this.moduleMap.get("NET_INTERFACE:MAC"),
    custom_address: string | undefined = this.moduleMap.get("NET_INTERFACE:ADDRESS"),
  ) {
    if (custom_mac && custom_address) {
      this.mac = custom_mac;
      this.address = custom_address;
      return;
    }
    this.mac = custom_mac || "00:00:00:00:00:00";
    this.address = custom_address || "127.0.0.1";
    const netInterfaces = os.networkInterfaces();
    for (const [_, infos] of Object.entries(netInterfaces)) {
      for (const info of infos as os.NetworkInterfaceInfo[]) {
        if (info.family === "IPv4") {
          if (info.address !== "127.0.0.1") {
            this.mac = info.mac;
            this.address = info.address;
            return;
          }
        }
      }
    }
  }
  mac!: string;
  address!: string;
}
