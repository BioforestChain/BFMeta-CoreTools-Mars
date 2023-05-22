import * as v8 from "node:v8";
import { Injectable } from "@bfchain/util";
import { FileHelper } from "./fileHelper";
import { ACCOUNT_MEMORY_STORAGE_KEYS } from "./constants";

@Injectable()
export class MemoryStorage<T extends object> {
  constructor(private __fileHelper: FileHelper) {}
  private __store: T = Object.create(null);
  private __inactiveStore: T = Object.create(null);

  initMemory<K extends keyof T>(key: K, value: T[K]) {
    this.__store[key] = value;
    return this.__store[key];
  }
  initInactiveMemory<K extends keyof T>(key: K, value: T[K]) {
    this.__inactiveStore[key] = value;
  }
  getMemory<K extends keyof T>(key: K) {
    return this.__store[key];
  }
  getInactiveMemory<K extends keyof T>(key: K) {
    return this.__inactiveStore[key];
  }
  setMemory<K extends keyof T>(key: K, value: T[K]) {
    return (this.__store[key] = value);
  }
  setInactiveMemory<K extends keyof T>(key: K, value: T[K]) {
    return (this.__inactiveStore[key] = value);
  }
  backup(path: string) {
    const _store = this.__store;
    const store = Object.create(null);
    for (const key in _store) {
      if (
        key === ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELEGATE_MAP ||
        key === ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_NEW_DELEGATE_MAP
      ) {
        continue;
      }
      store[key] = _store[key];
    }
    const buf = v8.serialize(store);
    this.__fileHelper.rewriteFileIfExist(path, buf);
  }
  backupInactiveMemory(path: string) {
    const _inactiveStore = this.__inactiveStore;
    const inactiveStore = Object.create(null);
    for (const key in _inactiveStore) {
      if (
        key === ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELEGATE_MAP ||
        key === ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_NEW_DELEGATE_MAP
      ) {
        continue;
      }
      inactiveStore[key] = _inactiveStore[key];
    }
    const buf = v8.serialize(inactiveStore);
    this.__fileHelper.rewriteFileIfExist(path, buf);
  }
  restore(store: T) {
    for (const key in store) {
      this.__store[key] = store[key];
    }
  }
  console() {
    console.log(this.__store);
  }
}
