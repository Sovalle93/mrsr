import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/authContext';

const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [loading, user, router]);

    if (loading) {
        return <div>Loading...</div>; // Or a loading spinner
    }

    return user ? children : null;
};

export default PrivateRoute;
