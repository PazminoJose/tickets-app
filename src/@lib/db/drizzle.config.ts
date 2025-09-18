import { envsServer } from "@/@config/envs.server";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/lib/db/schema.ts",
  dbCredentials: {
    url: envsServer.DATABASE_URL ?? ""
  }
});
