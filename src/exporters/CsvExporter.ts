import { stringify } from "csv-stringify/sync";
import {DataExporter} from "./DataExporter";
import {ensureDirExists, OUTPUT_DIR_PATH} from "../services/utils";
import {writeFileSync} from "fs";
import { join } from "path";

export class CsvExporter extends DataExporter {
    protected render(): string {
        return stringify(this.data, {
            header: true,
            columns: ["id", "name", "email", "phone"]
        });
    }

    protected save(): void {
        ensureDirExists();
        writeFileSync(join(OUTPUT_DIR_PATH, "users.csv"), this.result);
    }
}
