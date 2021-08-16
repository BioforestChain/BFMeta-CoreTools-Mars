export declare class BaseHelper {
    getVariableType(variable: any): string;
    isString(str: unknown): str is string;
    isArray(arr: unknown): arr is any[];
    isNaturalNumber(value: any): value is number;
}
