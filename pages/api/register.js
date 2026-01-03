import prisma from '../../lib/db/prismaClient';
import bcrypt from 'bcryptjs';

export default async function handler(req, res) {
    if (req.method === 'POST') {
        const { firstname, email, password } = req.body;

        if (!firstname || !email || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        try {
            const hashedPassword = await bcrypt.hash(password, 10);

            const user = await prisma.user.create({
                data: {
                    firstname,
                    email,
                    password: hashedPassword,
                },
            });

            const { password: _, ...userWithoutPassword } = user;

            return res.status(201).json({ message: 'Registration successful', user: userWithoutPassword });
        } catch (error) {
            console.error('Full error:', error);
            return res.status(500).json({ error: 'Error creating user', details: error.message });
        }
    } else {
        res.setHeader('Allow', ['POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
