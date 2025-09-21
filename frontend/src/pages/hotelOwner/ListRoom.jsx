import React, { useState } from "react";
import Title from "../../controllers/Title";

const roomDummyData = [
  {
    roomType: "Double Bed",
    amenities: ["Free WiFi", "Free Breakfast"],
    pricePerNight: 2500,
    isAvailable: true,
  },
  {
    roomType: "Luxury Suite",
    amenities: ["Free WiFi", "Free Breakfast", "Pool Access"],
    pricePerNight: 4500,
    isAvailable: false,
  },
  {
    roomType: "Single Bed",
    amenities: ["Free WiFi", "Free Breakfast", "Pool Access"],
    pricePerNight: 2500,
    isAvailable: true,
  },
  {
    roomType: "Triple Bed",
    amenities: ["Free WiFi", "Free Breakfast", "Pool Access"],
    pricePerNight: 6000,
    isAvailable: true,
  },
  {
    roomType: "Single Bed",
    amenities: ["Free WiFi", "Free Breakfast", "Pool Access"],
    pricePerNight: 2500,
    isAvailable: true,
  },
  {
    roomType: "Triple Bed",
    amenities: ["Free WiFi", "Free Breakfast", "Pool Access"],
    pricePerNight: 6000,
    isAvailable: true,
  },
  
  
];

const ListRoom = () => {
  const [rooms, setRooms] = useState(roomDummyData);

  const toggleAvailability = (index) => {
    const updatedRooms = [...rooms];
    updatedRooms[index].isAvailable = !updatedRooms[index].isAvailable;
    setRooms(updatedRooms);
  };

  return (
    <div>
      <Title
        align="left"
        title="Room Listings"
        subtitle="View, edit, or manage all listed rooms. Keep the information up-to-date to provide the best experience for users."
      />

      <p className="text-gray-500 mt-8">All Rooms</p>

      <div className="w-full max-w-4xl border border-gray-300 rounded-lg mt-3 shadow-md">
  <table className="w-full text-left">
    <thead className="bg-gray-200 sticky top-0 z-10">
      <tr>
        <th className="py-3 px-4 text-gray-800 font-medium">Name</th>
        <th className="py-3 px-4 text-gray-800 font-medium max-sm:hidden">
          Facilities
        </th>
        <th className="py-3 px-4 text-gray-800 font-medium text-center">
          Price / night
        </th>
        <th className="py-3 px-4 text-gray-800 font-medium text-center">
          Availability
        </th>
      </tr>
    </thead>
  </table>

  {/* Scrollable tbody wrapper */}
  <div className="max-h-96 overflow-y-auto">
    <table className="w-full text-left">
      <tbody className="text-sm">
        {rooms.map((item, index) => (
          <tr key={index} className="hover:bg-gray-50 transition">
            <td className="py-3 px-4 text-gray-700 border-t border-gray-300">
              {item.roomType}
            </td>
            <td className="py-3 px-4 text-gray-600 border-t border-gray-300 max-sm:hidden">
              {item.amenities.join(", ")}
            </td>
            <td className="py-3 px-4 border-t border-gray-300 text-blue-600 font-medium text-center">
              ₹ {item.pricePerNight}
            </td>
            <td className="py-3 px-4 border-t border-gray-300 text-center">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={item.isAvailable}
                  onChange={() => toggleAvailability(index)}
                />
                <div className="w-12 h-6 bg-gray-300 rounded-full peer-checked:bg-green-500 transition-colors duration-200"></div>
                <span className="dot absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-6"></span>
              </label>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

    </div>
  );
};

export default ListRoom;
