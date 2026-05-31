const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

async function main() {
  const sql = fs.readFileSync(path.resolve(__dirname, '..', 'init.sql'), 'utf8');
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  });

  await connection.query('DROP DATABASE IF EXISTS epms;');
  await connection.query(sql);
  console.log('Database reset and initialized from init.sql');
  await connection.end();
}

main().catch((err) => {
  console.error('Database initialization failed:', err.message);
  process.exit(1);
});
