import {DataExporter} from "./DataExporter";
import {writeFileSync} from "fs";
import {ensureDirExists, OUTPUT_DIR_PATH} from "../services/utils";
import { join } from "path";

export class JsonExporter extends DataExporter {
    protected render(): string {
        return JSON.stringify(this.data, null, 2);
    }

    protected save(): void {
        ensureDirExists();
        writeFileSync(join(OUTPUT_DIR_PATH, "users.json"), this.result);
    }
}
