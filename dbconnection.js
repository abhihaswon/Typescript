import { Pool } from "pg";
const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});
console.log("ACTUAL POOL PORT:", pool.options.port);
console.log("ACTUAL POOL database:", pool.options.database);
pool.on('connect', () => {
    console.log("db is connect");
});
export default pool;
