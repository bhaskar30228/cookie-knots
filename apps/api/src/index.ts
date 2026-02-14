import dotenv from "dotenv";
import { buildServer } from "./server";
import { setupCronJobs } from "./lib/mail.queue";
dotenv.config({ path: "apps/api/.env" });
console.log("API DATABASE_URL =", process.env.DATABASE_URL);

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is required");
}

if (!process.env.PORT) {
    throw new Error("PORT is required");
}
const app = buildServer();
const PORT = Number(process.env.PORT);
async function start(){
    try{
        await setupCronJobs();
        await app.listen({port:PORT, host:'0.0.0.0'});
        console.log("Server listening on port",PORT);
    }
    catch(err){
        app.log.error(err);
        process.exit(1);
    }
}

start();