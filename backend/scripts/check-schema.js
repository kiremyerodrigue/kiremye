const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

async function main() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'epms',
  });

  const [tables] = await conn.query('SHOW TABLES');
  console.log('TABLES:', tables.map((row) => Object.values(row)[0]).join(', '));

  const [deptCols] = await conn.query("SHOW COLUMNS FROM department");
  console.log('DEPARTMENT COLUMNS:', deptCols.map((col) => col.Field).join(', '));

  const [userCols] = await conn.query("SHOW COLUMNS FROM users").catch(() => []);
  console.log('USERS EXISTS:', userCols.length > 0);
  if (userCols.length) console.log('USERS COLUMNS:', userCols.map((col) => col.Field).join(', '));

  await conn.end();
}

main().catch((err) => {
  console.error('ERROR', err.message);
  process.exit(1);
});
