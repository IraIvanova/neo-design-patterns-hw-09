import {UserData} from "../data/UserData";
import {fetchUsers} from "../services/api";

export abstract class DataExporter {
    protected data: UserData[] = [];
    protected result: string = "";

    public async export() {
        await this.load();
        this.transform();
        this.result = "";
        this.beforeRender();
        this.result += this.render();
        this.afterRender();
        this.save();
    }

    protected async load(): Promise<void> {
        this.data = await fetchUsers();
    }

    protected transform(): void {
        this.data = this.data
            .map(({id, name, email, phone}): UserData => ({id, name, email, phone}))
            .sort((a, b) => a.name.localeCompare(b.name));
    }

    protected beforeRender() {
        // hook
    }

    protected afterRender() {
        // hook
    }

    protected abstract render(): string;

    protected abstract save(): void;
}
