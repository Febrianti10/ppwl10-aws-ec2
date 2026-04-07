import { PrismaClient } from "@prisma/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql"; // L-nya BESAR
import { createClient } from "@libsql/client";
import path from "path";

const dbUrl =
  process.env.DATABASE_URL || `file:${path.resolve(__dirname, "../dev.db")}`;

const client = createClient({
  url: dbUrl,
  authToken: process.env.DB_AUTH_TOKEN,
});

const adapter = new PrismaLibSQL(client); // L-nya BESAR
export const prisma = new PrismaClient({ adapter });
