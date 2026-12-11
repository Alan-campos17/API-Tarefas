import mysql from "mysql2/promise";
import { createApp } from "./app";
import { mysqlRepository } from "./mysqlRepository";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Defina DATABASE_URL no .env");

const port = Number(process.env.PORT ?? 3000);
createApp(mysqlRepository(mysql.createPool(url))).listen(port, () => console.log(`API em http://localhost:${port}`));
