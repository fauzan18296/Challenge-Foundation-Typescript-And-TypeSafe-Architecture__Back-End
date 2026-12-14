import type { Express } from "express";
import "dotenv/config";
import express from "express";
import { env } from "./config/envConfig.js";
import userRoute from "./routes/userRoute.js"

const app:Express = express();
const PORT:number = env.PORT;

app.use(express.json());
app.use("/users", userRoute);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}!`);
});
