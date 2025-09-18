import { pgTable, serial, text } from "drizzle-orm/pg-core";

// Tables
export const person = pgTable("person", {
  personID: serial().primaryKey(),
  name: text()
});
