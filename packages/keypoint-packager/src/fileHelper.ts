import * as fs from "node:fs";
import * as os from "node:os";
import { Injectable } from "@bfchain/util";

const CHUNK_SIZE = 16 * 1024 * 1024;

@Injectable()
export class FileHelper {
  private __splitChar: string = "/";

  rewriteFileIfExist(savePath: string, data: Buffer) {
    if (fs.existsSync(savePath)) {
      fs.unlinkSync(savePath);
    }
    let offset = 0;
    let fd = 0;
    try {
      fd = fs.openSync(savePath, "a");
      while (true) {
        const buf = data.slice(offset, offset + CHUNK_SIZE);
        fs.appendFileSync(fd, buf);
        offset += buf.length;
        if (offset >= data.length) {
          break;
        }
      }
    } catch (error) {
      throw error;
    } finally {
      fs.closeSync(fd);
    }
  }

  readFileFromPath(tagetPath: string) {
    if (!fs.existsSync(tagetPath)) {
      throw new Error(`no ${tagetPath} file`);
    }
    let fd = 0;
    try {
      fd = fs.openSync(tagetPath, "r");
      const state = fs.statSync(tagetPath);
      const fileSize = state.size;
      const buf = Buffer.allocUnsafe(fileSize);
      let position = 0;
      while (true) {
        const remainSize = fileSize - position;
        const number = fs.readSync(
          fd,
          buf,
          position,
          remainSize > CHUNK_SIZE ? CHUNK_SIZE : remainSize,
          position,
        );
        position += number;
        if (position >= fileSize) {
          break;
        }
      }
      return buf;
    } catch (error) {
      throw error;
    } finally {
      fs.closeSync(fd);
    }
  }

  delDir(path: string) {
    if (fs.existsSync(path)) {
      const files = fs.readdirSync(path);
      files.forEach((file) => {
        const curPath = path + "/" + file;
        if (fs.statSync(curPath).isDirectory()) {
          this.delDir(curPath);
        } else {
          fs.unlinkSync(curPath);
        }
      });
      fs.rmdirSync(path);
    }
  }

  mkdirSync(dir: string) {
    switch (os.platform()) {
      case "win32":
        this.__splitChar = "\\";
        break;
      case "darwin":
        break;
      case "linux":
        this.__splitChar = "/";
        break;
      default:
        break;
    }
    const paths = dir.split(this.__splitChar);
    return new Promise<void>((resolve, reject) => {
      for (let index = 1; index <= paths.length; index++) {
        const newPath = paths.slice(0, index).join("/");
        fs.access(newPath, (err) => {
          // 文件不存在就创建
          if (err) {
            fs.mkdir(newPath, (err) => {});
          }
        });
      }

      resolve();
    });
  }

  /**
   * 删除目标文件夹下的所有子文件
   */
  deleteFolder(targetPath: string) {
    if (!fs.existsSync(targetPath)) {
      return;
    }
    if (fs.statSync(targetPath).isDirectory()) {
      const files = fs.readdirSync(targetPath);

      files.forEach((file, index) => {
        const curPath = targetPath + "/" + file;
        if (fs.statSync(curPath).isDirectory()) {
          // 递归删除子文件夹
          return this.deleteFolder(curPath);
        }
        // 删除文件
        fs.unlinkSync(curPath);
      });
      fs.rmdirSync(targetPath);
    } else {
      fs.unlinkSync(targetPath);
    }
  }

  /**
   * 初始化路径，若路径已存在，!!! 则删除路径中的所有文件
   */
  forceInitPath(path: string) {
    if (fs.existsSync(path)) {
      const files = fs.readdirSync(path);
      files.forEach((file) => {
        fs.unlinkSync(`${path}/${file}`);
      });
    } else {
      fs.mkdirSync(path, { recursive: true });
    }
  }

  /**
   * 初始化路径
   */
  initPath(path: string) {
    if (!fs.existsSync(path)) {
      fs.mkdirSync(path, { recursive: true });
    }
  }

  /**
   * 读取路径中的文件,若不存在路径 则抛错
   */
  forceReadPathFiles(path: string) {
    if (fs.existsSync(path)) {
      return fs.readdirSync(path);
    } else {
      throw new Error(`path ${path} is not a dir`);
    }
  }

  checkExistsSync(path: string) {
    return fs.existsSync(path);
  }

  /**
   * 读取路径中的文件,若不存在路径 则抛错
   */
  readStat(path: string) {
    if (fs.existsSync(path)) {
      return fs.statSync(path);
    } else {
      throw new Error(`path ${path} is not a dir`);
    }
  }
}
