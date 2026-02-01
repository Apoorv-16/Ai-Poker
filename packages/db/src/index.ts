import { config } from 'dotenv';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

// Load .env from workspace root (poker/) so DATABASE_URL is available when run via turbo
const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: resolve(__dirname, '../../../.env') });

const connectionString = process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/poker';

const client = postgres(connectionString);

export const db = drizzle(client, { schema });

export * from './schema';
export { eq, and, or, desc, asc, sql, gte, lte, ne, inArray } from 'drizzle-orm';
