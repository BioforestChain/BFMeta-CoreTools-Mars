import { ModuleStroge } from "@bfchain/util";
export declare class NetworkInterfaceHelper {
    protected moduleMap: ModuleStroge;
    constructor(moduleMap: ModuleStroge);
    reset(custom_mac?: string | undefined, custom_address?: string | undefined): void;
    mac: string;
    address: string;
}
