import mysql from 'mysql2/promise';
import { config } from 'dotenv';

config();

const conn = await mysql.createConnection(process.env.DATABASE_URL);

const statements = [
  `CREATE TABLE IF NOT EXISTS \`custom_attractions\` (
    \`id\` int AUTO_INCREMENT NOT NULL,
    \`dayNumber\` int NOT NULL,
    \`name\` varchar(255) NOT NULL,
    \`nameCn\` varchar(255) NOT NULL,
    \`time\` varchar(50) NOT NULL DEFAULT '',
    \`duration\` varchar(100) NOT NULL DEFAULT '',
    \`description\` text,
    \`tips\` text,
    \`mapUrl\` varchar(500) NOT NULL DEFAULT '',
    \`tags\` varchar(1000) NOT NULL DEFAULT '[]',
    \`icon\` varchar(10) NOT NULL DEFAULT '📍',
    \`sortOrder\` int NOT NULL DEFAULT 999,
    \`addedBy\` varchar(255) NOT NULL DEFAULT '',
    \`createdAt\` timestamp NOT NULL DEFAULT (now()),
    \`updatedAt\` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT \`custom_attractions_id\` PRIMARY KEY(\`id\`)
  )`,
  `CREATE TABLE IF NOT EXISTS \`custom_restaurants\` (
    \`id\` int AUTO_INCREMENT NOT NULL,
    \`dayNumber\` int NOT NULL,
    \`attractionId\` varchar(100) NOT NULL DEFAULT '',
    \`name\` varchar(255) NOT NULL,
    \`nameCn\` varchar(255) NOT NULL,
    \`type\` varchar(100) NOT NULL DEFAULT '',
    \`priceRange\` varchar(100) NOT NULL DEFAULT '',
    \`note\` text,
    \`mapUrl\` varchar(500) NOT NULL DEFAULT '',
    \`addedBy\` varchar(255) NOT NULL DEFAULT '',
    \`createdAt\` timestamp NOT NULL DEFAULT (now()),
    \`updatedAt\` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT \`custom_restaurants_id\` PRIMARY KEY(\`id\`)
  )`,
  `CREATE TABLE IF NOT EXISTS \`day_notes\` (
    \`id\` int AUTO_INCREMENT NOT NULL,
    \`dayNumber\` int NOT NULL,
    \`note\` text NOT NULL,
    \`addedBy\` varchar(255) NOT NULL DEFAULT '',
    \`createdAt\` timestamp NOT NULL DEFAULT (now()),
    CONSTRAINT \`day_notes_id\` PRIMARY KEY(\`id\`)
  )`,
];

for (const stmt of statements) {
  try {
    await conn.execute(stmt);
    const tableName = stmt.match(/CREATE TABLE IF NOT EXISTS `(\w+)`/)?.[1];
    console.log(`✅ Table ready: ${tableName}`);
  } catch(e) {
    console.error('❌ Error:', e.message);
  }
}

await conn.end();
console.log('✅ Migration complete!');
