const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

// Safer initializer: does NOT try to DROP DATABASE.
// Useful when the MySQL user does not have permission to drop databases.
async function main() {
  const sql = fs.readFileSync(path.resolve(__dirname, '..', 'init.sql'), 'utf8');

  const host = process.env.DB_HOST || 'localhost';
  const user = process.env.DB_USER || 'root';
  const password = process.env.DB_PASSWORD || '';
  const database = process.env.DB_NAME || 'epms';

  const connection = await mysql.createConnection({
    host,
    user,
    password,
    multipleStatements: true,
  });

  // Ensure target database exists
  await connection.query(`CREATE DATABASE IF NOT EXISTS ${database};`);

  // Switch database context and run the init.sql.
  // init.sql contains: CREATE DATABASE IF NOT EXISTS epms; USE epms; ...
  // so we can run it directly, but we keep it resilient by ensuring database exists.
  await connection.query(`USE ${database};`);
  await connection.query(sql);

  console.log('Database initialized from init.sql (no-drop mode)');
  await connection.end();
}

main().catch((err) => {
  console.error('Database initialization failed:', err.message);
  process.exit(1);
});

