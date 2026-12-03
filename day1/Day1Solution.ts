import {Solution} from "../Solution";

export class Day1Solution implements Solution {
    day = 1;

    calculatePart1(rawData: string): BigInt {
        return this.processData(this.parseData(rawData))
            .slice(0, 3)
            .reduce((sum, num) => BigInt(sum.toString()) * BigInt(num.toString()), BigInt(1));
    }

    calculatePart2(rawData: string): BigInt {
        const normalized = this.processData(this.parseData(rawData));
        return normalized
            .slice(Math.max(normalized.length - 3, 1))
            .reduce((sum, num) => BigInt(sum.toString()) * BigInt(num.toString()), BigInt(1));
    }

    parseData(rawData: string): BigInt[] {
        return rawData.split("\n").map((rawNum: string) => BigInt(rawNum));
    }

    private processData(parsedData: BigInt[]): BigInt[] {
        const nums : {[key: string]: BigInt} = {};

        for (const num of parsedData) {
            let currentNum = nums[num.toString()] ?? BigInt(0);

            nums[num.toString()] = currentNum + BigInt(1);
        }

        return Object.keys(nums)
            .sort((a, b) => Number(nums[b] - nums[a]));
    }
}