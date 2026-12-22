import {DataExporter} from "./DataExporter";
import {writeFileSync} from "fs";
import {ensureDirExists, OUTPUT_DIR_PATH} from "../services/utils";
import {XMLBuilder} from "fast-xml-parser";
import {join} from "path";

export class XmlExporter extends DataExporter {
    protected render(): string {
        const builder = new XMLBuilder({
            format: true,
            indentBy: "  ",
        });

        return builder.build({
            users: {
                user: this.data,
            },
        }).trimEnd();
    }

    protected save(): void {
        ensureDirExists();
        writeFileSync(join(OUTPUT_DIR_PATH, "users.xml"), this.result);
    }

    protected beforeRender() {
        this.result += '<?xml version="1.0" encoding="UTF-8"?>\n';
    }

    protected afterRender() {
        this.result += `\n<!-- Експорт згенеровано: ${new Date().toISOString()} -->`;
    }
}
