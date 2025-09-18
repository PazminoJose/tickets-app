import { envsServer } from "@/@config/envs.server";
import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const connectionString = envsServer.DATABASE_URL;

let dbInstance: (NodePgDatabase<typeof schema> & { $client: Pool }) | null = null;

export const getDB = () => {
  if (!dbInstance) {
    const pool = new Pool({
      connectionString
    });
    dbInstance = drizzle(pool, { schema });
  }
  return dbInstance;
};
