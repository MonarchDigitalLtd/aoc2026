import {Solution} from "../Solution";

export class Day1Solution implements Solution {
    calculatePart1(parsedData: BigInt[]): BigInt {
        return this.processData(parsedData)
            .slice(0, 3)
            .reduce((sum, num) => BigInt(sum.toString()) * BigInt(num.toString()), BigInt(1));
    }

    calculatePart2(parsedData: BigInt[]): BigInt {
        const normalized = this.processData(parsedData);
        return normalized
            .slice(Math.max(normalized.length - 3, 1))
            .reduce((sum, num) => BigInt(sum.toString()) * BigInt(num.toString()), BigInt(1));
    }

    private processData(parsedData: BigInt[]): BigInt[] {
        const nums : {[key: string]: BigInt} = {};

        for (const num of parsedData) {
            let currentNum = nums[num.toString()] ?? BigInt(0);

            nums[num.toString()] = currentNum + BigInt(1);
        }

        return Object.keys(nums)
            .sort((a, b) => Number(nums[b] - nums[a]))
            .map(num => parseInt(num))
    }
}