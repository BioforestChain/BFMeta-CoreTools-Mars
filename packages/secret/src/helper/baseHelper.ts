export class BaseHelper {
  /**
   * 获取输入值的类型
   *
   * @param variable
   */
  getVariableType(variable: any) {
    return Object.prototype.toString.call(variable);
  }

  /**
   * 是否是一个字符串
   *
   * @param str
   */
  isString(str: unknown): str is string {
    return typeof str === "string";
  }

  /**
   * 是否是一个数组
   *
   * @param arr
   */
  isArray(arr: unknown): arr is any[] {
    return this.getVariableType(arr) === "[object Array]";
  }

  /**
   * 判断输入值是否是非负整数
   *
   * @param value
   */
  isNaturalNumber(value: any): value is number {
    return Number.isInteger(value) && value >= 0;
  }
}
