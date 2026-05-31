const bcrypt = require('bcrypt');
require('dotenv').config();
const { query } = require('./db');

async function main() {
  const username = 'admin';
  const password = 'admin123';
  const passwordHash = await bcrypt.hash(password, 10);

  await query(
    'INSERT INTO users (username, passwordHash) VALUES (?, ?) ON DUPLICATE KEY UPDATE passwordHash = VALUES(passwordHash)',
    [username, passwordHash]
  );

  // eslint-disable-next-line no-console
  console.log('Seeded user admin/admin123');
}

main().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});

