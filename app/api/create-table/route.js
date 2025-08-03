// app/api/create-table/route.js
import pool from '@/lib/db';

export async function GET() {
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users3 (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100) UNIQUE,
        password TEXT,
        age INTEGER
      );
    `;

    await pool.query(createTableQuery);

    return new Response(JSON.stringify({ message: 'Table users3 created successfully' }), {
      status: 200,
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Failed to create table' }), {
      status: 500,
    });
  }
}
