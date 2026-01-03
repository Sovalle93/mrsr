import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
return (
    <>
        <footer className="bg-[#fffcf9] text-black py-6">
            <div className="container mx-auto text-center">
                <p className="text-sm">
                &copy; {new Date().getFullYear()} Rosario Ovalle
                </p>
                <div className="flex justify-center mt-4">
                <a
                    href="https://github.com/Sovalle93"
                    className="text-gray-400 hover:text-black mx-2"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                >
                    <FaGithub size={24} />
                </a>
                <a
                    href="https://www.linkedin.com/in/sovalleg1993/"
                    className="text-gray-400 hover:text-black mx-2"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                >
                    <FaLinkedin size={24} />
                </a>
                </div>
            </div>
        </footer>
    </>
);
}
