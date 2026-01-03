import Link from 'next/link';

const imageBank = [
    {
    src: 'https://res.cloudinary.com/dmivjpb65/image/upload/v1734433091/samples/ecommerce/leather-bag-gray.jpg',
    alt: 'primera foto',
    title: 'Diseño',
    link: '/design',
},
{
    src: 'https://res.cloudinary.com/dmivjpb65/image/upload/v1734433092/samples/landscapes/nature-mountains.jpg',
    alt: 'segunda foto',
    title: 'Fotografía',
    link: '/photography',
},

{
    src: 'https://res.cloudinary.com/dmivjpb65/image/upload/v1734433091/samples/ecommerce/accessories-bag.jpg',
    alt: 'tercera foto',
    title: 'Arte',
    link: '/art',
},
];



const Showcase = () => {
    return (
        <>
            <div className="max-w-7xl mx-auto py-12 px-6 sm:px-8">
                <div className="grid gap-8 md:grid-cols-2">
                {imageBank.map((image, index) => (
                    <div
                        key={index}
                        className="group bg-cover bg-center bg-no-repeat rounded-lg shadow-lg overflow-hidden 
                                    flex flex-col justify-center items-center
                                    w-[36rem] h-[25.5rem] relative"
                    >
                        <div
                        className="absolute inset-0 bg-cover bg-center
                                    transition-transform duration-300 ease-in-out
                                    group-hover:scale-[1.05]"
                        style={{
                            backgroundImage: `url(${image.src})`,
                            backgroundSize: 'cover',
                            transformOrigin: 'center',
                        }}
                        alt={image.alt}
                        />
                    <div className="relative z-10 p-6 text-center">
                        <h2 className="text-2xl font-bold mb-4 text-white">{image.title}</h2>
                        <Link href={image.link}>
                            <button
                            className="mt-4 inline-block px-4 py-2
                                        bg-transparent text-white
                                        border border-white rounded-none
                                        hover:bg-white hover:bg-opacity-10"
                            >
                            Ver
                            </button>
                        </Link>
                    </div>
                </div>
                ))}
                </div>
            </div>
        </>
    );
};

export default Showcase;

