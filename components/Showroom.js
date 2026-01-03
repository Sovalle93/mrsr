const StoreShowroom = () => {
    const products = [
        {
        title: "Artwork 1",
        price: "$50",
        image: "https://res.cloudinary.com/dmivjpb65/image/upload/v1734433091/samples/ecommerce/leather-bag-gray.jpg",
        },
        {
        title: "Artwork 2",
        price: "$75",
        image: "https://res.cloudinary.com/dmivjpb65/image/upload/v1734433092/samples/landscapes/nature-mountains.jpg",
        },
        {
        title: "Artwork 3",
        price: "$60",
        image: "https://res.cloudinary.com/dmivjpb65/image/upload/v1734433092/samples/ecommerce/accessories-bag.jpg",
        },
        {
        title: "Artwork 4",
        price: "$80",
        image: "https://res.cloudinary.com/dmivjpb65/image/upload/v1734433092/samples/animals/cat.jpg",
        },
        {
        title: "Artwork 5",
        price: "$100",
        image: "https://res.cloudinary.com/dmivjpb65/image/upload/v1734433092/samples/animals/kitten-playing.jpg",
        },
        {
        title: "Artwork 6",
        price: "$65",
        image: "https://res.cloudinary.com/dmivjpb65/image/upload/v1734433092/samples/landscapes/beach-boat.jpg",
        },
    ];

    return (
        <>
            <div className="    py-16">
            {/* Flashy Title */}
            <div className="text-center mb-12">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 tracking-wide relative">
                Galeria
                </h1>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-3 gap-6 mx-auto max-w-6xl px-4">
                    {products.map((product, index) => (
                        <div
                        key={index}
                        className="w-[11.2rem] flex flex-col items-center"
                        >
                        {/* Image Background */}
                        <div
                            className="w-[10rem] h-[10rem] bg-cover bg-center rounded-lg shadow-md"
                            style={{
                            backgroundImage: `url(${product.image})`,
                            }}
                        ></div>
                        {/* Title and Price */}
                        <div className="text-center mt-4">
                            <h3 className="text-lg font-bold text-gray-800">{product.title}</h3>
                            <p className="text-sm font-medium text-gray-600">{product.price}</p>
                        </div>
                        </div>
                    ))}
                    </div>
            </div>
        </>
    );
};

    export default StoreShowroom;
