import { useState, useEffect } from "react";

const Hero = () => {
    const images = [
        "https://res.cloudinary.com/dmivjpb65/image/upload/v1734433098/samples/cup-on-a-table.jpg",
        "https://res.cloudinary.com/dmivjpb65/image/upload/v1734433550/2_tg4dmv.jpg",
        "https://res.cloudinary.com/dmivjpb65/image/upload/v1734433550/1_fck4z1.jpg",
    ];
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            nextImage();
        }, 5000);

        return () => clearInterval(timer);
    }, [currentIndex]);

    const nextImage = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? images.length - 1 : prevIndex - 1
        );
    };

    return (
        <>
            <div className="w-full h-screen relative bg-cover flex items-center justify-center overflow-hidden">
                <div
                    className={`absolute inset-0 flex transition-transform duration-700 ease-in-out`}
                    style={{
                        transform: `translateX(-${currentIndex * 100}%)`,
                    }}
                >
                    {images.map((image, index) => (
                        <img
                            key={index}
                            src={image}
                            alt={`Art ${index + 1}`}
                            className="w-full h-full object-cover flex-shrink-0"
                        />
                    ))}
                </div>

                <div
                    onClick={prevImage}
                    className="absolute left-0 top-0 h-full w-1/2 group z-10 hover-zone cursor-left-chevron"
                ></div>
                <div
                    onClick={nextImage}
                    className="absolute right-0 top-0 h-full w-1/2 group z-10 hover-zone cursor-right-chevron"
                ></div>

                <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-gray-100 bg-opacity-55 px-2 py-2 rounded-lg">
                    {images.map((_, index) => (
                        <div
                            key={index}
                            className={`w-1 h-1 rounded-full ${
                                currentIndex === index
                                    ? "bg-black"
                                    : "bg-gray-400"
                            } transition-colors duration-300`}
                        ></div>
                    ))}
                </div>

                <div className="absolute z-10 text-center">
                    <h3 className="text-white text-2lg font-bold px-4 py-2 rounded-lg">
                        Bienvenidos
                    </h3>
                    <h1 className="text-white text-3xl font-light px-4 py-2 rounded-lg bg-black bg-opacity-5 drop-shadow-lg">
                        Diseño | Arte | Fotografía
                    </h1>
                </div>
            </div>
        </>
    );
};

export default Hero;
