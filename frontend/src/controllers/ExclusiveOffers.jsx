import React from "react";
import Title from "./Title";
import { FaArrowRight } from "react-icons/fa";

const ExclusiveOffers = () => {
  // ✅ Dummy data for offers
  const exclusiveOffers = [
    {
      _id: "1",
      image:
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
      priceOff: 25,
      title: "Luxury Beach Resort",
      description: "Relax in style with our seaside luxury package.",
      expiryDate: "Sept 20, 2025",
    },
    {
      _id: "2",
      image:
        "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?w=800&q=80",
      priceOff: 40,
      title: "Mountain Escape",
      description: "Reconnect with nature at our mountain cabins.",
      expiryDate: "Oct 10, 2025",
    },
    {
      _id: "3",
      image:
        "https://images.unsplash.com/photo-1568495248636-6432b97bd949?w=800&q=80",
      priceOff: 30,
      title: "City Lights Hotel",
      description: "Experience vibrant city life with premium comfort.",
      expiryDate: "Nov 1, 2025",
    },
  ];

  return (
    <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 xl:px-32 pt-12 pb-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row items-center justify-between w-full">
        <Title
          align="left"
          title="Exclusive Offers"
          subtitle="Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories."
        />
        <button className="flex items-center gap-2 cursor-pointer group max-md:mt-12 text-blue-600 font-medium">
          View All Offers
          <FaArrowRight className="group-hover:translate-x-1 transition-all" />
        </button>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 w-full">
        {exclusiveOffers.map((item) => (
          <div
            key={item._id}
            className="group relative flex flex-col justify-between h-80 rounded-xl overflow-hidden shadow-lg bg-no-repeat bg-cover bg-center p-6"
            style={{ backgroundImage: `url(${item.image})` }}
          >
            {/* Discount Badge */}
            <p className="px-3 py-1 absolute top-4 left-4 text-xs bg-white text-gray-800 font-medium rounded-full">
              {item.priceOff}% OFF
            </p>

            {/* Offer Content */}
            <div className="z-10 mt-auto bg-black/50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-200">{item.description}</p>
              <p className="text-xs mt-1 text-gray-300">
                Expires {item.expiryDate}
              </p>

              {/* Button */}
              <button className="flex items-center gap-2 cursor-pointer mt-3 group text-sm font-medium text-white">
                Book Now
                <FaArrowRight className="group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExclusiveOffers;
