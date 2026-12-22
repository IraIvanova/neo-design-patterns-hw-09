import { readFileSync } from "fs";
import { parse } from "csv-parse/sync";
import { UserData } from "../data/UserData";

export class CsvIterator implements Iterable<UserData> {
    private readonly users: UserData[];

    constructor(fileName: string) {
        const content = readFileSync(fileName, "utf-8");

        const rows: string[][] = parse(content, {
            from_line: 2,
            skip_empty_lines: true
        });

        this.users = rows.map(([id, name, email, phone]) => ({
            id: Number(id),
            name,
            email,
            phone
        }));
    }

    *[Symbol.iterator](): IterableIterator<UserData> {
        yield* this.users;
    }
}