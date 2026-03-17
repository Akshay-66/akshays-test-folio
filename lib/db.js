import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // from .env
});

export const query = (text, params) => pool.query(text, params);
