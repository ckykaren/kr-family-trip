import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const sql = `
CREATE TABLE IF NOT EXISTS \`votes\` (
  \`id\` int AUTO_INCREMENT NOT NULL,
  \`attractionId\` varchar(100) NOT NULL DEFAULT '',
  \`voteType\` enum('up','down') NOT NULL,
  \`voterName\` varchar(255) NOT NULL,
  \`createdAt\` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT \`votes_id\` PRIMARY KEY(\`id\`)
);
`;

const conn = await mysql.createConnection(process.env.DATABASE_URL);
try {
  await conn.execute(sql);
  console.log("✅ votes table created successfully");
} catch (err) {
  if (err.code === "ER_TABLE_EXISTS_ERROR") {
    console.log("ℹ️ votes table already exists");
  } else {
    console.error("❌ Migration failed:", err.message);
    process.exit(1);
  }
} finally {
  await conn.end();
}
