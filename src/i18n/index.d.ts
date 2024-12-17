import { resources } from "./index";

declare module "i18next" {
    interface CustomTypeOptions {
        // defaultNS: "en";
        resources: typeof resources["en"];
    }
}