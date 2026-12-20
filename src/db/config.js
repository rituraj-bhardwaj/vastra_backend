import { Pool } from 'pg'
import 'dotenv/config';

const database_url = process.env.DATABASE_CONNECTION_STRING;
console.log("database_url:", database_url);

 
const pool = new Pool({
  connectionString: database_url,
  ssl: {
    rejectUnauthorized: true
  }
});

pool.on("error", (err) => {
    console.log('Database_ERROR:', err);
});

// async function fetchData() {
//     try {
//         const users = await pool.query("SELECT * FROM practice_users");
//         console.log(users.rows);
//     } catch (error) {
//         console.log('DATABASE_ERROR:', error);
//     }
// }
// fetchData();

export default pool;