import getEnvVar from "@/lib/env";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: getEnvVar().db.uri,
});
const db = drizzle({ client: pool });

export default db;
