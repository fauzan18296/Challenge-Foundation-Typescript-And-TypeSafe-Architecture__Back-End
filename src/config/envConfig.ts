import { newConfig } from "ts-app-env";
import { appENV } from "../types/appEnvTypesConfig.ts";
// Configure Environtment Variables
export const env = newConfig(appENV, process.env);