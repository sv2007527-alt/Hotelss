import React, { useState } from "react";

const Collections = () => {
  const [collections] = useState([
    {
      category: "Men",
      products: [
        {
          id: 1,
          name: "Men's T-Shirt",
          price: "₹1,200",
          image: "https://m.media-amazon.com/images/I/71YXzeOuslL._SX679_.jpg",
        },
        {
          id: 2,
          name: "Men's Hoodie",
          price: "₹2,499",
          image: "https://m.media-amazon.com/images/I/71PpRdfB5xL._SY741_.jpg",
        },
        {
          id: 3,
          name: "Men's Shorts",
          price: "₹999",
          image: "https://m.media-amazon.com/images/I/81UyQ4k8YOL._SY741_.jpg",
        },
      ],
    },
    {
      category: "Women",
      products: [
        {
          id: 4,
          name: "Women's Dress",
          price: "₹1,800",
          image: "https://m.media-amazon.com/images/I/71m-v3n0LJL._SY741_.jpg",
        },
        {
          id: 5,
          name: "Women's Crop Top",
          price: "₹1,200",
          image: "https://m.media-amazon.com/images/I/61IvM58u3VL._SY741_.jpg",
        },
        {
          id: 6,
          name: "Women's Jeans",
          price: "₹2,499",
          image: "https://m.media-amazon.com/images/I/71MTsYpoYJL._SY741_.jpg",
        },
      ],
    },
    {
      category: "Kids",
      products: [
        {
          id: 7,
          name: "Kids T-Shirt",
          price: "₹799",
          image: "https://m.media-amazon.com/images/I/71ZjLjoJfZL._SY741_.jpg",
        },
        {
          id: 8,
          name: "Kids Shorts",
          price: "₹599",
          image: "https://m.media-amazon.com/images/I/81cD+8+PZJL._SY741_.jpg",
        },
      ],
    },
  ]);

  return (
    <div className="p-6 md:p-10 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
        🛍️ Our Collections
      </h1>

      {collections.map((section, index) => (
        <div key={index} className="mb-12">
          {/* Category Title */}
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">
            {section.category}
          </h2>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {section.products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition transform hover:scale-105 p-5 flex flex-col items-center text-center"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-32 h-32 sm:w-40 sm:h-40 object-contain mb-4"
                />
                <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  {product.price}
                </p>
                <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm sm:text-base">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Collections;
