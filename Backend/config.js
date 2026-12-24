import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USERNAME || process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

try {
  const connection = await db.getConnection();
  console.log(' Connected to MySQL database: mystore');
  connection.release();
} catch (err) {
  console.error('Database connection failed:', err.message);
}

export default db;