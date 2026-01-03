import { getUserByEmail, createUser } from '../../lib/db/queries';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { name, email, password } = req.body;
    try {
      const user = await getUserByEmail(email);
      if (user) {
        res.status(400).json({ error: 'User already exists' });
      } else {
        const userId = await createUser(name, email, password);
        res.status(201).json({ id: userId });
      }
    } catch (error) {
      console.error('Error in getUser handler:', error);
      res.status(500).json({ error: 'Error creating user' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}