import { readFileSync } from "fs";
import { UserData } from "../data/UserData";
import { XMLParser } from "fast-xml-parser";

export class XmlIterator implements Iterable<UserData> {
    private readonly users: UserData[];

    constructor(fileName: string) {
        const content = readFileSync(fileName, "utf-8");

        const parser = new XMLParser({
            parseTagValue: false,
            isArray: (_, path) => path === "users.user"
        });

        const data = parser.parse(content);
        const rows: Record<keyof UserData, string>[] =
            data.users.user ?? [];

        this.users = rows.map(row => ({
            ...row,
            id: Number(row.id)
        }));
    }

    *[Symbol.iterator](): IterableIterator<UserData> {
        yield* this.users;
    }
}
