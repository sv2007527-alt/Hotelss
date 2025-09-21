import React from "react";
import HotelCard from "./HotelCard";
import Title from "./Title";
import { useNavigate } from "react-router-dom";
const FeaturedDestination = () => {
    // Dummy Data
    const navigate = useNavigate();
    const roomsDummyData = [
        {
            _id: "1",
            images: [
                "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
            ],
            hotel: {
                name: "Grand Palace Hotel",
                address: "123 Main St, New York",
            },
            pricePerNight: 120,
            rating: 4.5,
        },
        {
            _id: "2",
            images: [
                "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
            ],
            hotel: {
                name: "Seaside Resort",
                address: "Beach Road, Miami",
            },
            pricePerNight: 180,
            rating: 4.8,
        },
        {
            _id: "3",
            images: [
                "https://images.unsplash.com/photo-1568495248636-6432b97bd949?w=800&q=80",
            ],
            hotel: {
                name: "Mountain View Inn",
                address: "Hilltop Lane, Denver",
            },
            pricePerNight: 95,
            rating: 4.2,
        },
        // {
        //   _id: "4",
        //   images: [
        //     "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?w=800&q=80",
        //   ],
        //   hotel: {
        //     name: "Luxury Stay",
        //     address: "Downtown, Los Angeles",
        //   },
        //   pricePerNight: 250,
        //   rating: 4.9,
        // },
    ];

    return (
        <div className="flex flex-col items-center px-6 md:px-16 bg-slate-50 py-20">
            <Title title="Featured Destination" subtitle="Discovered our handpicked selection of exceptional properties around the world" />
            <div className="flex flex-wrap items-center justify-center gap-6 mt-20">
                {roomsDummyData.slice(0, 4).map((room, index) => (
                    <HotelCard key={room._id} room={room} index={index} />
                ))}
            </div>
            <button onClick={() => { navigate('/rooms'); scrollTo(0, 0) }}
                className="my-16 px-4 py-2 text-sm font-medium border border-gray-300 rounded
      bg-white hover:bg-gray-50 transition-all cursor-pointer">
                View All Destination
            </button>
        </div>
    );
};

export default FeaturedDestination;
