import pool from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  try {
    const { name, email, password, age } = await req.json();

    if (!email || !password || !age || !name) {
      return new Response(JSON.stringify({ error: 'All fields required' }), { status: 400 });
    }

    const hashed = await bcrypt.hash(password, 10);

    await pool.query(
      'INSERT INTO users3 (name, email, password, age) VALUES ($1, $2, $3, $4)',
      [name, email, hashed, age]
    );

    return new Response(JSON.stringify({ message: 'User created' }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Signup failed' }), { status: 500 });
  }
}
