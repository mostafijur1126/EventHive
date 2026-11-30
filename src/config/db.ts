import pg from "pg";
import config from "./env.js";

const { Pool } = pg;

export const pool = new Pool({
  connectionString: config.connection_string,
});
