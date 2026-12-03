import {Solution} from "../Solution";

export class Day2Solution implements Solution {
    day = 2;

    calculatePart1(rawData: string): BigInt {
        const waypoints = rawData.split("");
        return new StepCounter().traverseWaypoints(waypoints);
    }

    calculatePart2(rawData: string): BigInt {
        const waypoints: Waypoint[] = rawData.split("").filter(waypoint => isWaypoint(waypoint));

        console.log(new StepCounter().maximiseJourneyTime(waypoints));
        return BigInt(-1);
    }
}

function isWaypoint(maybeWaypoint: string): maybeWaypoint is Waypoint {
    return ["r", "o", "y", "g", "b", "v"].includes(maybeWaypoint);
}

class StepCounter {
    private currentWaypoint = "r";
    private readonly stepsLookup: {[key: string]: {[key: string]: number}} = {
        "r": {
            "o": 1,
            "y": 2,
            "g": 3,
            "b": 4,
            "v": 5,
            "r": 6,
        },
        "o": {
            "y": 1,
            "g": 2,
            "b": 3,
            "v": 4,
            "r": 5,
            "o": 6,
        },
        "y": {
            "g": 1,
            "b": 2,
            "v": 3,
            "r": 4,
            "o": 5,
            "y": 6,
        },
        "g": {
            "b": 1,
            "v": 2,
            "r": 3,
            "o": 4,
            "y": 5,
            "g": 6,
        },
        "b": {
            "v": 1,
            "r": 2,
            "o": 3,
            "y": 4,
            "g": 5,
            "b": 6,
        },
        "v": {
            "r": 1,
            "o": 2,
            "y": 3,
            "g": 4,
            "b": 5,
            "v": 6,
        },
    };
    readonly validWaypoints: Waypoint[] = ["r", "o", "y", "g", "b", "v"];

    private goToWaypoint(waypoint: string): number {
        const steps = this.stepsLookup[this.currentWaypoint][waypoint];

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

    maximiseJourneyTime(waypoints: Waypoint[]): string {
        const counts: WaypointToBigInt = {
            "r": BigInt(0),
            "o": BigInt(0),
            "y": BigInt(0),
            "g": BigInt(0),
            "b": BigInt(0),
            "v": BigInt(0),
        };
        let presentWaypoints: Waypoint[] = [];
        waypoints.forEach(waypoint => {
            if (!presentWaypoints.includes(waypoint)) {
                presentWaypoints.push(waypoint);
            }
            const currentCount: BigInt = counts[waypoint] ? counts[waypoint] : BigInt(0);
            counts[waypoint] = BigInt(currentCount.toString()) + BigInt(1);
        });

        // First calculate the steps only for moving between the same colours
        const sameWaypointSteps = this.validWaypoints
            .map(waypoint => this.calculateStepsForBlockOfSingleWaypoint(counts[waypoint]))
            .reduce((current, next) => BigInt(current.toString()) + BigInt(next.toString()), BigInt(0));

        const differentWaypointSteps = this.calculateStepsForDifferentWaypoints(presentWaypoints);


        console.log(waypoints);

        return "";
    }

    private calculateStepsForBlockOfSingleWaypoint(count: BigInt): BigInt {
        const total = (BigInt(count.toString()) - BigInt(1)) * BigInt(6);

        return total > BigInt(0) ? total : BigInt(0);
    }

    private calculateStepsForDifferentWaypoints(waypoints: Waypoint[]): BigInt {
        let currentWaypoint = waypoints.shift();

        let total = 0;
        while (currentWaypoint != undefined && waypoints.length > 0) {
            const furthestAway = this.calculateFurthestAway(currentWaypoint, waypoints);
            total += furthestAway.distance;
            currentWaypoint = furthestAway.waypoint;
            waypoints = waypoints.filter(waypoint => waypoint != furthestAway.waypoint);
        }


        console.log(currentWaypoint);
        return BigInt(-1);
    }

    private calculateFurthestAway(startWaypoint: Waypoint, waypoints: Waypoint[]): { "waypoint": Waypoint, "distance": number, } {
        const furthestAway = {
            "waypoint": startWaypoint,
            "distance": -1,
        };

        waypoints.forEach(waypoint => {
            const distance = this.stepsLookup[startWaypoint][waypoint];

            if (distance != undefined && distance > furthestAway.distance) {
                furthestAway.waypoint = waypoint;
                furthestAway.distance = distance;
            }
        });

        return furthestAway;
    }
}

type Waypoint = "r" | "o" | "y" | "g" | "b" | "v"

type WaypointToBigInt = {
    "r": BigInt
    "o": BigInt
    "y": BigInt
    "g": BigInt
    "b": BigInt
    "v": BigInt,
}