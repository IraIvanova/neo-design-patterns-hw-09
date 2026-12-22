import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class JsonIterator implements Iterable<UserData> {
    private readonly users: UserData[];

    constructor(fileName: string) {
        const content = readFileSync(fileName, "utf-8");

        this.users = JSON.parse(content);
    }

    *[Symbol.iterator](): IterableIterator<UserData> {
        yield* this.users;
    }
}
