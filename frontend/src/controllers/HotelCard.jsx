import React from "react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa"; // ⭐ Star icon from react-icons

const HotelCard = ({ room, index }) => {
    return (
        <Link
            to={"/rooms/" + room._id}
            onClick={() => window.scrollTo(0, 0)}
            key={room._id}
            className="block max-w-sm mx-auto rounded-xl overflow-hidden shadow-md hover:shadow-lg transition"
        >
            {/* Image + Best Seller */}
            <div className="relative">
                <img
                    src={room.images[0]}
                    alt={room.hotel.name}
                    className="w-full h-48 object-cover"
                />
                {index % 2 === 0 && (
                    <p className="px-3 py-1 absolute top-3 left-3 text-xs bg-white
        text-gray-800 font-medium rounded-full">
                        Best Seller
                    </p>
                )}
            </div>

            {/* Content */}
            <div className="p-4">
                <div className="flex items-center justify-between">
                    <p className="font-semibold text-lg text-gray-800">{room.hotel.name}</p>
                    <div className="flex items-center gap-1 text-yellow-500 text-sm">
                        <FaStar /> {room.rating}
                    </div>
                </div>
                <p className="text-gray-600 text-sm">{room.hotel.address}</p>

                <div className="flex items-center justify-between mt-3">
                    <p>
                        <span className="text-xl text-gray-800">${room.pricePerNight}</span>
                        /night
                    </p>
                    <button
                        className="px-3 py-1 text-sm font-medium border border-gray-300 
        rounded hover:bg-gray-50 transition-all"
                    >
                        Book Now
                    </button>
                </div>
            </div>
        </Link>

    );
};

export default HotelCard;
