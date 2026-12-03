
import {describe, expect, test} from '@jest/globals';
import * as fs from 'fs';
import {Day1Solution} from "./day1/Day1Solution";
import {Day2Solution} from "./day2/Day2Solution";
import {Solution} from "./Solution";

type RawAnswers = {
    "part1Examples": number[],
    "part2Examples": number[],
    "part1": number,
    "part2": number,
};

type Answers = {
    "part1Examples": BigInt[],
    "part2Examples": BigInt[],
    "part1": BigInt,
    "part2": BigInt,
};

type RawData = {
    "part1Examples": string[],
    "part2Examples": string[],
    "real": string
};

function getAnswers(day: number): Answers {
    const rawAnswers: RawAnswers = JSON.parse(fs.readFileSync(`./day${day}/answers.json`, 'utf8'));
    return {
        "part1Examples": rawAnswers.part1Examples.map(answer => BigInt(answer)),
        "part2Examples": rawAnswers.part2Examples.map(answer => BigInt(answer)),
        "part1": BigInt(rawAnswers.part1),
        "part2": BigInt(rawAnswers.part2),
    };
}

function getData(day: number): RawData {
    return  JSON.parse(fs.readFileSync(`./day${day}/data.json`, 'utf8'));
}

describe('Run daily solutions', () => {
    const solutions = [
        new Day1Solution(),
        new Day2Solution(),
    ];

    function runTests(solution: Solution) {
        const answers = getAnswers(solution.day);
        const data = getData(solution.day);

        describe(`Day ${solution.day} Part 1 Examples`, () => {
            data.part1Examples.forEach((exampleData, index) => {
                test(`Example ${index + 1}`, () => {
                    expect(solution.calculatePart1(exampleData)).toEqual(answers.part1Examples[index]);
                });
            });
        });

        test(`Day ${solution.day} Part 1`, () => {
            expect(solution.calculatePart1(data.real)).toEqual(answers.part1);
        });

        describe(`Day ${solution.day} Part 2 Examples`, () => {
            data.part2Examples.forEach((exampleData, index) => {
                test(`Example ${index + 1}`, () => {
                    expect(solution.calculatePart2(exampleData)).toEqual(answers.part2Examples[index]);
                });
            });
        });

        test(`Day ${solution.day} Part 2`, () => {
            expect(solution.calculatePart2(data.real)).toEqual(answers.part2);
        });
    }

    solutions.forEach(solution => runTests(solution));
});