import { envsServer } from "@/@config/envs.server";
import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const connectionString = envsServer.DATABASE_URL;

let dbInstance: NodePgDatabase | null = null;

export const getDB = () => {
  if (!dbInstance) {
    const pool = new Pool({
      connectionString
    });
    dbInstance = drizzle({ client: pool });
  }
  return dbInstance;
};
