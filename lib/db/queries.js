import connection from './mysqlClient';

export async function getUserByEmail(email) {
  try {
    const [rows] = await connection.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
  } catch (error) {
    console.error('Error fetching user by email:', error);
    throw new Error('Database query failed');
  }
}

export async function getUserById(id) {
  try {
    const [rows] = await connection.execute('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0] || null;
  } catch (error) {
    console.error('Error fetching user by ID:', error);
    throw new Error('Database query failed');
  }
}

export async function createUser(name, email, password) {
  try {
    const [result] = await connection.execute(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, password]
    );
    return result.insertId;
  } catch (error) {
    console.error('Error creating user:', error);
    throw new Error('Database query failed');
  }
}
