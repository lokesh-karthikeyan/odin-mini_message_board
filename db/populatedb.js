#! /usr/bin/env node

import { Client } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  text VARCHAR ( 255 ) NOT NULL,
  username VARCHAR ( 255 ) NOT NULL,
  added TIMESTAMP NOT NULL
);

INSERT INTO messages (text, username, added)
VALUES
  ('Hi there!', 'Amando', NOW()),
  ('Hello World', 'Charles', NOW()),
  ('GoodBye World', 'Bob', NOW());
`;

async function main() {
  console.log('Seeding...');

  const connectionString = process.argv[2] || process.env.DATABASE_URL;

  if (!connectionString) {
    console.error("Please provide a database connection string as an argument or set DATABASE_URL in .env");
    process.exit(1);
  }
  
  const client = new Client({ connectionString });

  try {
    await client.connect();
    await client.query(SQL);
    console.log('Done seeding messages table');
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await client.end()
  }
}

main();
