import jwt from 'jsonwebtoken';
import prisma from '../../lib/db/prismaClient';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }
    
    const { token } = req.body;
    console.log('Received token:', token);
    
    try {
        // Decode token without verification to inspect its contents
        const decoded = jwt.decode(token, { complete: true });
        console.log('Decoded token payload:', decoded?.payload);
        
        // Verify token using the secret on the server side
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        console.log('Verified token:', verified);
        
        // Find user in the database using email from the token
        const user = await prisma.user.findUnique({
            where: { email: verified.email },
            select: { id: true, email: true, firstname: true }, // Specify fields to return
        });
        
        if (!user) {
            console.log('User not found for email:', verified.email);
            return res.status(401).json({ message: 'User not found' });
        }
        
        // Send back user data
        res.status(200).json({ user: { id: user.id, firstname: user.firstname, email: user.email } });
    } catch (error) {
        console.error('Error verifying token:', error);
        res.status(401).json({ message: 'Invalid token' });
    }
}