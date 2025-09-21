import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import { FaMapPin } from 'react-icons/fa';

const CheckBox = ({ label, selected = false, onChange = () => { } }) => {
  return (
    <label className='flex gap-3 items-center cursor-pointer mt-2 text-sm'>
      <input type="checkbox" checked={selected} onChange={(e) => onChange(e.target.checked, label)} />
      <span className='font-light select-none'>{label}</span>
    </label>
  )
}

const RadioButton = ({ label, selected = false, onChange = () => { } }) => {
  return (
    <label className='flex gap-3 items-center cursor-pointer mt-2 text-sm'>
      <input type="radio" name='sortOption' checked={selected} onChange={() => onChange(label)} />
      <span className='font-light select-none'>{label}</span>
    </label>
  )
}

const AllRooms = () => {
  const navigate = useNavigate();
  const [openFilters, setOpenFilters] = useState(false);

  const roomTypes = ["Single Bed", "Double Bed", "Luxury Room", "Family Suites"];
  const priceRange = ["0 to 500", "500 to 1000", "1000 to 1500", "1500 to 2000"];
  const sortOption = ["Price Low To High", "Price High To Low", "Newest First"];

  const roomsDummyData = [
    {
      id: 1,
      name: "Deluxe Ocean View",
      city: "Miami",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1000&q=80",
      review: "Spacious suite with a breathtaking ocean view, perfect for a relaxing vacation.",
      rating: 5,
      address: "Miami Beach, USA",
      pricePerNight: 250,
      amenities: ["Free WiFi", "Ocean View", "Breakfast Included", "Pool Access"]
    },
    {
      id: 2,
      name: "Executive Business Room",
      city: "New York",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
      review: "Designed for professionals with modern amenities and workspace included.",
      rating: 4,
      address: "New York City, USA",
      pricePerNight: 180,
      amenities: ["Free WiFi", "Workspace", "Gym Access", "24/7 Service"]
    },
    {
      id: 3,
      name: "Cozy Mountain Cabin",
      city: "Aspen",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      review: "Enjoy peace and serenity surrounded by stunning mountain views.",
      rating: 5,
      address: "Aspen, Colorado",
      pricePerNight: 220,
      amenities: ["Mountain View", "Fireplace", "Hiking Trails", "Pet Friendly"]
    },
  ];

  return (
    <div className="flex flex-col lg:flex-row items-start justify-between 
  pt-28 md:pt-24 px-4 md:px-16 lg:px-24 xl:px-32 gap-8 lg:gap-16">


      {/* Filters Section (Top in mobile, Right in desktop) */}
      <div className="order-1 lg:order-2 w-full lg:w-80 bg-white border border-gray-300 
  rounded-lg shadow-sm text-gray-600 mb-6 sticky lg:top-15">

        <div className="flex items-center justify-between px-3 py-2 border-b border-gray-300">
          <p className="text-base font-medium text-gray-800">FILTERS</p>
          <div className="text-xs cursor-pointer">
            <span onClick={() => setOpenFilters(!openFilters)} className="lg:hidden">
              {openFilters ? 'HIDE' : 'SHOW'}
            </span>
            <span className="hidden lg:block">CLEAR</span>
          </div>
        </div>
        <div className={`${openFilters ? 'h-auto' : 'h-0 lg:h-auto'} overflow-hidden transition-all duration-700`}>
          <div className='px-3 pt-3'>
            <p className="text-gray-800 pb-2 font-medium">Popular filters</p>
            {roomTypes.map((room, index) => (
              <CheckBox key={index} label={room} />
            ))}
          </div>
          <div className='px-3 pt-3'>
            <p className="text-gray-800 pb-2 font-medium">Price Range</p>
            {priceRange.map((range, index) => (
              <CheckBox key={index} label={`$ ${range}`} />
            ))}
          </div>
          <div className='px-3 pt-3 pb-5'>
            <p className="text-gray-800 pb-2 font-medium">Sort By</p>
            {sortOption.map((option, index) => (
              <RadioButton key={index} label={option} />
            ))}
          </div>
        </div>
      </div>

      {/* Rooms Section */}
      <div className="order-2 lg:order-1 flex-1">
        <div className="flex flex-col items-start text-left mb-6">
          <h1 className="font-playfair text-4xl md:text-[40px]">Hotel Rooms</h1>
          <p className="text-sm md:text-base text-gray-500/90 mt-2 max-w-xl">
            Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories.
          </p>
        </div>

        {roomsDummyData.map((room) => (
          <div
            key={room.id}
            className="flex flex-col md:flex-row items-center gap-6 border-b border-gray-300 pb-8 mb-10 last:border-0 last:pb-0"
          >
            {/* Hotel Image */}
            <img
              onClick={() => { navigate(`/rooms/${room.id}`); scrollTo(0, 0); }}
              src={room.image}
              alt={room.name}
              title="View Room Details"
              className="h-64 md:h-72 lg:h-80 w-full md:w-1/2 rounded-xl shadow-lg object-cover cursor-pointer"
            />

            {/* Info Section */}
            <div className="md:w-1/2 flex flex-col gap-3">
              <p className="text-gray-500">{room.city}</p>
              <p
                onClick={() => { navigate(`/rooms/${room.id}`); scrollTo(0, 0); }}
                className="text-gray-800 text-2xl md:text-3xl font-playfair cursor-pointer"
              >
                {room.name}
              </p>

              {/* Rating */}
              <div className="flex items-center text-yellow-500">
                {"⭐".repeat(room.rating)}
                <span className="text-gray-600 ml-2">200+ reviews</span>
              </div>

              {/* Location */}
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <FaMapPin className="w-5 h-5 text-red-500" />
                <span>{room.address}</span>
              </div>

              {/* Review */}
              <p className="text-gray-600 mt-2">{room.review}</p>

              {/* Amenities */}
              <div className="flex flex-wrap gap-2 mt-2">
                {room.amenities.map((amenity, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-xs bg-gray-100 border border-gray-300 rounded-full text-gray-700"
                  >
                    {amenity}
                  </span>
                ))}
              </div>

              {/* Price */}
              <p className="text-xl font-bold text-green-600 mt-3">
                ${room.pricePerNight}
                <span className="text-sm text-gray-500 font-normal"> / night</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AllRooms
