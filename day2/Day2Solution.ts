import {Solution} from "../Solution";

export class Day2Solution implements Solution {
    day = 2;

    calculatePart1(rawData: string): BigInt {
        const waypoints = rawData.split("");
        return new StepCounter().traverseWaypoints(waypoints);
    }

    calculatePart2(_rawData: string): BigInt {
        return BigInt(1);
    }
}

class StepCounter {
    private currentWaypoint = "r";
    private stepsLookup: {[key: string]: number} = {
        "r:o": 1,
        "r:y": 2,
        "r:g": 3,
        "r:b": 4,
        "r:v": 5,
        "r:r": 6,

        "o:y": 1,
        "o:g": 2,
        "o:b": 3,
        "o:v": 4,
        "o:r": 5,
        "o:o": 6,

        "y:g": 1,
        "y:b": 2,
        "y:v": 3,
        "y:r": 4,
        "y:o": 5,
        "y:y": 6,

        "g:b": 1,
        "g:v": 2,
        "g:r": 3,
        "g:o": 4,
        "g:y": 5,
        "g:g": 6,

        "b:v": 1,
        "b:r": 2,
        "b:o": 3,
        "b:y": 4,
        "b:g": 5,
        "b:b": 6,

        "v:r": 1,
        "v:o": 2,
        "v:y": 3,
        "v:g": 4,
        "v:b": 5,
        "v:v": 6,
    };

    private goToWaypoint(waypoint: string): number {
        const steps = this.stepsLookup[`${this.currentWaypoint}:${waypoint}`];

        if (steps === undefined) {
            throw `Invalid start & destination waypoints: ${this.currentWaypoint} -> ${waypoint}`;
        }

        this.currentWaypoint = waypoint;

        return steps;
    }

    traverseWaypoints(waypoints: string[]): BigInt {
        let totalSteps = BigInt(0);
        waypoints.forEach(waypoint => {
            const steps = this.goToWaypoint(waypoint);
            totalSteps += BigInt(steps);
        });

        return totalSteps;
    }
}