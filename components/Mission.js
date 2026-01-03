import { useEffect, useState } from 'react';

const Mission = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
        const section = document.getElementById('mission-text');
        const sectionPosition = section.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;

        if (sectionPosition < screenPosition) {
            setIsVisible(true);
        }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Cloudinary image sources
    const mainImage =
        'https://res.cloudinary.com/dmivjpb65/image/upload/v1734433091/samples/landscapes/beach-boat.jpg';
    const bottomImages = [
        {
        src: 'https://res.cloudinary.com/dmivjpb65/image/upload/v1734433092/samples/landscapes/landscape-panorama.jpg',
        title: 'Arte',
        size: '30x50 cm',
        price: '$32.000',
        },
        {
        src: 'https://res.cloudinary.com/dmivjpb65/image/upload/v1734433098/samples/chair-and-coffee-table.jpg',
        title: 'Diseño',
        size: '50x70 cm',
        price: '$44.000',
        },
    ];

    return (
        <>
            <div className="bg-[#f7f7f7] flex flex-col py-12 px-6 sm:px-8">
            {/* Main Section */}
            <div className="flex flex-col lg:flex-row">
                {/* Left Image Section */}
                <div
                className="flex-1 bg-cover bg-center h-[30rem] rounded-lg"
                style={{
                    backgroundImage: `url(${mainImage})`,
                }}
                ></div>

                {/* Right Text Section */}
                <div
                id="mission-text"
                className={`flex-1 flex flex-col justify-center px-6 lg:px-12 transition-opacity duration-1000 ${
                    isVisible ? 'opacity-100' : 'opacity-0'
                }`}
                >
                <h2 className="text-4xl font-bold mb-4">Pasion por el Arte</h2>
                <p className="text-lg text-gray-700">
                    Hacer arte por pasion
                </p>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="flex gap-6 mt-12">
                {bottomImages.map((image, index) => (
                <div
                    key={index}
                    className="flex-1 bg-white shadow-md rounded-lg overflow-hidden"
                >
                    <div
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url(${image.src})` }}
                    ></div>
                    <div className="p-4">
                    <h3 className="text-lg font-semibold">{image.title}</h3>
                    <p className="text-sm text-gray-500"> {image.size}</p>
                    <p className="text-sm text-gray-500"> {image.price}</p>
                    </div>
                </div>
                ))}
            </div>
            </div>
        </>
    );
    };

export default Mission;
