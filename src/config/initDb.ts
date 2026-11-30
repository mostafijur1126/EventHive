import { pool } from "./db.js";

const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(250) NOT NULL,
    role VARCHAR(25) CHECK (role IN ('organizer','attendee')) DEFAULT 'attendee',

    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    );
`;

export const initDatabase = async () => {
  await pool.query(createTableQuery);
  console.log("Database table created successfully!");
};
