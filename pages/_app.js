import '../styles/globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { AuthProvider } from '../contexts/authContext';
import dynamic from 'next/dynamic';

function MyApp({ Component, pageProps }) {

return (
    <AuthProvider>
        <Navbar />
        <Component {...pageProps} />
        <Footer />
        </AuthProvider>
    );
    }

export default dynamic(() => Promise.resolve(MyApp), {
ssr: false,
});
