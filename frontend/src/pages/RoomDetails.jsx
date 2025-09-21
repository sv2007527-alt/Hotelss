import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaMapPin, FaStar } from "react-icons/fa";

// ✅ Dummy data should be defined here
const roomsDummyData = [
  {
    id: "1",
    name: "Deluxe Ocean View",
    city: "Miami",
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1505692794403-32a7e42d3dfd?auto=format&fit=crop&w=1000&q=80",
    ],
    review: "Spacious suite with a breathtaking ocean view, perfect for a relaxing vacation.",
    rating: 5,
    address: "Miami Beach, USA",
    pricePerNight: 250,
    amenities: ["Free WiFi", "Ocean View", "Breakfast Included", "Pool Access"],
    specifications: {
      size: "550 sq ft",
      bed: "King Bed",
      occupancy: "2 Adults",
      view: "Ocean View"
    },
    description: `Nestled in the heart of Miami Beach, our Deluxe Ocean View suite offers
  the ultimate coastal escape. Wake up to panoramic views of the Atlantic,
  indulge in premium amenities, and unwind with direct access to the beach
  and pool. Whether you're here for a romantic getaway or a family vacation,
  this room combines comfort with breathtaking scenery.`
  },
  {
    id: "2",
    name: "Executive Business Room",
    city: "New York",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1542317854-f9596c8d8b9b?auto=format&fit=crop&w=1000&q=80",
    ],
    review: "Designed for professionals with modern amenities and workspace included.",
    rating: 4,
    address: "New York City, USA",
    pricePerNight: 180,
    amenities: ["Free WiFi", "Workspace", "Gym Access", "24/7 Service"],
    specifications: {
      size: "400 sq ft",
      bed: "Queen Bed",
      occupancy: "2 Adults, 1 Child",
      view: "City View"
    },
    description: `Nestled in the heart of Miami Beach, our Deluxe Ocean View suite offers
  the ultimate coastal escape. Wake up to panoramic views of the Atlantic,
  indulge in premium amenities, and unwind with direct access to the beach
  and pool. Whether you're here for a romantic getaway or a family vacation,
  this room combines comfort with breathtaking scenery.`
  },
  {
    id: "3",
    name: "Cozy Mountain Cabin",
    city: "Aspen",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600585154164-5a243b5d57c6?auto=format&fit=crop&w=1000&q=80",
    ],
    review: "Enjoy peace and serenity surrounded by stunning mountain views.",
    rating: 5,
    address: "Aspen, Colorado",
    pricePerNight: 220,
    amenities: ["Mountain View", "Fireplace", "Hiking Trails", "Pet Friendly"],
    specifications: {
      size: "650 sq ft",
      bed: "2 Queen Beds",
      occupancy: "4 Guests",
      view: "Mountain View"
    },
    description: `Nestled in the heart of Miami Beach, our Deluxe Ocean View suite offers
  the ultimate coastal escape. Wake up to panoramic views of the Atlantic,
  indulge in premium amenities, and unwind with direct access to the beach
  and pool. Whether you're here for a romantic getaway or a family vacation,
  this room combines comfort with breathtaking scenery.`
  }
];


// ✅ Facility icons (keep here too)
const facilityIcons = {
  "Free WiFi": "https://cdn-icons-png.flaticon.com/512/888/888879.png",
  "Ocean View": "https://cdn-icons-png.flaticon.com/512/4151/4151650.png",
  "Breakfast Included": "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
  "Pool Access": "https://cdn-icons-png.flaticon.com/512/3662/3662817.png",
  "Workspace": "https://cdn-icons-png.flaticon.com/512/272/272354.png",
  "Gym Access": "https://cdn-icons-png.flaticon.com/512/2963/2963708.png",
  "24/7 Service": "https://cdn-icons-png.flaticon.com/512/2921/2921222.png",
  "Mountain View": "https://cdn-icons-png.flaticon.com/512/854/854878.png",
  Fireplace: "https://cdn-icons-png.flaticon.com/512/3076/3076969.png",
  "Hiking Trails": "https://cdn-icons-png.flaticon.com/512/1060/1060825.png",
  "Pet Friendly": "https://cdn-icons-png.flaticon.com/512/616/616408.png",
};

const RoomDetails = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState(null);

  useEffect(() => {
    const foundRoom = roomsDummyData.find((room) => room.id === id);
    if (foundRoom) {
      setRoom(foundRoom);
      setMainImage(foundRoom.images[0]);
    }
  }, [id]);

  if (!room) return <p className="p-10 text-center">Room not found!</p>;

  return (
    <div className="py-25 px-4 md:px-16 lg:px-24 xl:px-32">
      {/* Title */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-2">
        <h1 className="text-3xl md:text-4xl font-playfair">
          {room.name} <span className="font-inter text-sm">({room.city})</span>
        </h1>
        <p className="text-sm font-inter py-1.5 px-3 text-white bg-orange-500 rounded-full">
          20% OFF
        </p>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1 mt-2">
        {Array.from({ length: room.rating }).map((_, i) => (
          <FaStar key={i} className="text-yellow-500" />
        ))}
        <p className="ml-2">200+ reviews</p>
      </div>

      {/* Address */}
      <div className="flex items-center gap-1 text-gray-500 mt-2">
        <FaMapPin className="w-5 h-5 text-red-500" />
        <span>{room.address}</span>
      </div>

      {/* Images */}
      <div className="flex flex-col lg:flex-row gap-6 mt-6">
        {/* Left: Main Image */}
        <div className="lg:w-2/3 w-full">
          <img
            src={mainImage}
            alt="room"
            className="w-full h-96 rounded-xl shadow-lg object-cover"
          />
        </div>

        {/* Right: Thumbnails */}
        <div className="grid grid-cols-2  gap-4 lg:w-1/2 w-full">
          {room?.images.length > 1 && room.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`thumbnail-${idx}`}
              onClick={() => setMainImage(img)}
              className={`w-full  rounded-xl object-cover cursor-pointer shadow-md transition 
              ${mainImage === img && "outline-3 outline-orange-500"}`}
            />
          ))}
        </div>
      </div>

      {/* Highlights */}
      <div className="flex flex-col md:flex-row md:justify-between mt-10 gap-8">
        <div className="flex flex-col">
          <h1 className="text-3xl md:text-4xl font-playfair mb-4">
            Experience Luxury Like Never Before
          </h1>
          <div className="flex flex-wrap items-center gap-4">
            {room.amenities.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100"
              >
                {facilityIcons[item] && (
                  <img
                    src={facilityIcons[item]}
                    alt={item}
                    className="w-5 h-5"
                  />
                )}
                <p className="text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Price */}
        <p className="text-2xl font-medium">${room.pricePerNight}/night</p>
      </div>
      {/* ✅ Booking Form */}
      <div className="mt-12 p-6 bg-gray-50 rounded-xl shadow-md">
        <h2 className="text-xl md:text-2xl font-semibold mb-4">Book Your Stay</h2>
        <form className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Check-in</label>
            <input
              type="date"
              className="w-full border rounded-lg p-2 text-sm md:text-base focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Check-out</label>
            <input
              type="date"
              className="w-full border rounded-lg p-2 text-sm md:text-base focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Guests</label>
            <input
              type="number"
              min="1"
              defaultValue="1"
              className="w-full border rounded-lg p-2 text-sm md:text-base focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div className="flex items-end">
            <button
              type="button"
              className="w-full bg-orange-500 text-white text-sm md:text-base font-medium py-2 px-4 rounded-lg hover:bg-orange-600 transition"
            >
              Check Availability
            </button>
          </div>
        </form>
      </div>

      {/* ✅ Common Specifications */}
      <div className="mt-12">
        <h2 className="text-xl md:text-2xl font-semibold mb-4">Room Specifications</h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 bg-white p-4 md:p-6 rounded-xl shadow">
          <div>
            <p className="text-xs md:text-sm text-gray-500">Size</p>
            <p className="font-medium text-sm md:text-base">{room.specifications.size}</p>
          </div>
          <div>
            <p className="text-xs md:text-sm text-gray-500">Bed</p>
            <p className="font-medium text-sm md:text-base">{room.specifications.bed}</p>
          </div>
          <div>
            <p className="text-xs md:text-sm text-gray-500">Occupancy</p>
            <p className="font-medium text-sm md:text-base">{room.specifications.occupancy}</p>
          </div>
          <div>
            <p className="text-xs md:text-sm text-gray-500">View</p>
            <p className="font-medium text-sm md:text-base">{room.specifications.view}</p>
          </div>
        </div>
      </div>


      {/* ✅ Hotel Description */}
      <div className="mt-12">
        <h2 className="text-xl md:text-2xl font-playfair font-semibold mb-4">
          About This Hotel
        </h2>
        <p className="text-gray-700 leading-relaxed text-sm md:text-base font-inter bg-slate-100 p-4 md:p-6 rounded-xl shadow">
          {room?.description}
        </p>
      </div>
      {/* ✅ Host & Reviews */}
      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-slate-200 p-6 rounded-xl shadow-md">
        {/* Host Info */}
        <div className="flex items-center gap-4">
          <img
            src={facilityIcons["Hiking Trails"]}
            alt="host"
            className="w-14 h-14 rounded-full object-cover border"
          />
          <div>
            <h3 className="text-lg font-semibold font-inter">
              Hosted by {room?.host?.name || "John Doe"}
            </h3>
            <p className="text-sm text-gray-500">Superhost · 2 years hosting</p>
          </div>
        </div>

        {/* Rating & Reviews */}
        <div className="flex items-center gap-2 text-orange-500">
          {/* ⭐ rating stars */}
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill={i < (room?.rating || 4) ? "currentColor" : "lightgray"}
              className="w-5 h-5"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.357 4.195a1 1 0 00.95.69h4.41c.969 0 1.371 1.24.588 1.81l-3.57 2.59a1 1 0 00-.364 1.118l1.358 4.195c.3.921-.755 1.688-1.54 1.118l-3.57-2.59a1 1 0 00-1.176 0l-3.57 2.59c-.785.57-1.84-.197-1.54-1.118l1.357-4.195a1 1 0 00-.364-1.118l-3.57-2.59c-.783-.57-.38-1.81.588-1.81h4.41a1 1 0 00.95-.69l1.357-4.195z" />
            </svg>
          ))}
          <span className="text-gray-700 font-medium ml-1">
            {room?.rating || 4.5} · {room?.reviews || 120} reviews
          </span>
        </div>
      </div>

    </div>
  );
};

export default RoomDetails;
