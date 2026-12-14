import Database, { type Database as BetterSqliteDatabase } from "better-sqlite3";
import path from "path";
import process from "process";
import fs from "fs";

const dbPath = path.resolve(process.cwd(), "./databases/01_users_account.sqlite");
fs.mkdirSync(path.dirname(dbPath), { recursive: true });
export const db: BetterSqliteDatabase = new Database(dbPath);