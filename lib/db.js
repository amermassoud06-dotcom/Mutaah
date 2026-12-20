import { Pool } from "pg";

const globalForPool = globalThis;

export function getPool() {
  if (!process.env.DATABASE_URL) return null;
  if (!globalForPool.mutaahPgPool) {
    globalForPool.mutaahPgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 3,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 7000,
    });
  }
  return globalForPool.mutaahPgPool;
}

export async function dbQuery(text, values = []) {
  const pool = getPool();
  if (!pool) throw new Error("DATABASE_NOT_CONFIGURED");
  return pool.query(text, values);
}
