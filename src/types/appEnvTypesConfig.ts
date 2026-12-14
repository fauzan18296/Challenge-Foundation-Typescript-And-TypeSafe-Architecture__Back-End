import { number, string } from "ts-app-env";

// Declare Config Types Of Envirotnment Variables
export const appENV = {
  PORT: number({
    env: "PORT_ENV",
    default: 3500,
  }),
};