
import {describe, expect, test} from '@jest/globals';
import * as fs from 'fs';
import {Day1Solution} from "./day1/Day1Solution";

type RawAnswers = {
    "part1Example": number,
    "part2Example": number,
    "part1": number,
    "part2": number,
};

type Answers = {
    "part1Example": BigInt,
    "part2Example": BigInt,
    "part1": BigInt,
    "part2": BigInt,
};

type RawData = {
    "example": string,
    "real": string
};

type Data = {
    "example": BigInt[],
    "real": BigInt[],
};

function getAnswers(day: number): Answers {
    const rawAnswers: RawAnswers = JSON.parse(fs.readFileSync(`./day${day}/answers.json`, 'utf8'));
    return {
        "part1Example": BigInt(rawAnswers.part1Example),
        "part2Example": BigInt(rawAnswers.part2Example),
        "part1": BigInt(rawAnswers.part1),
        "part2": BigInt(rawAnswers.part2),
    };
}

function getData(day: number): Data {
    function parseData(data: string): BigInt[] {
        return data.split("\n").map((rawNum: string) => BigInt(rawNum));
    }

    const rawData: RawData = JSON.parse(fs.readFileSync(`./day${day}/data.json`, 'utf8'));
    return {
        "example": parseData(rawData.example),
        "real": parseData(rawData.real),
    };
}

describe('Run daily solutions', () => {
    const days = [1];

    function runTests(day: number) {
        const answers = getAnswers(day);
        const data = getData(day);
        const solution = new Day1Solution();

        test('Part 1 Example', () => {
            expect(solution.calculatePart1(data.example)).toEqual(answers.part1Example)
        });

        test('Part 1', () => {
            expect(solution.calculatePart1(data.real)).toEqual(answers.part1);
        });

        test('Part 2 Example', () => {
            expect(solution.calculatePart2(data.example)).toEqual(answers.part2Example)
        });

        test('Part 2', () => {
            expect(solution.calculatePart2(data.real)).toEqual(answers.part2);
        });
    }

    days.forEach(day => runTests(day));
});