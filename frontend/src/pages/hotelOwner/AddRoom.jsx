import React, { useState } from "react";
import Title from "../../controllers/Title";

const AddRoom = () => {
  const [images, setImages] = useState({
    1: null,
    2: null,
    3: null,
    4: null,
  });

  const [input, setInput] = useState({
    roomType: "",
    pricePerNight: 0,
    amenities: {
      "Free WiFi": false,
      "Free Breakfast": false,
      "Free Services": false,
      "Free Access": false,
    },
  });

  const handleImageChange = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      setImages({ ...images, [index]: URL.createObjectURL(file) });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  const handleAmenityChange = (amenity) => {
    setInput((prev) => ({
      ...prev,
      amenities: { ...prev.amenities, [amenity]: !prev.amenities[amenity] },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", input);
    console.log("Images:", images);
    alert("Room added successfully (dummy submit)");
  };

  return (
    <div className="flex-grow">
      <form
        onSubmit={handleSubmit}
        className="p-4 sm:p-8 max-w-5xl mx-auto bg-white shadow-lg rounded-xl mt-4 mb-20"
      >
        <Title
          align="left"
          title="Add Room"
          subtitle="Provide accurate details, pricing, and amenities to enhance the booking experience."
        />

        {/* Upload area */}
        <div className="grid grid-cols-4 gap-3 my-6 justify-items-center">
          {Object.keys(images).map((key) => (
            <label
              key={key}
              className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 
                 rounded-lg h-20 w-20 cursor-pointer hover:border-blue-500 hover:bg-blue-50 
                 transition group shadow-sm"
            >
              {images[key] ? (
                <img
                  src={images[key]}
                  alt="Preview"
                  className="h-full w-full object-cover rounded-lg"
                />
              ) : (
                <span className="text-gray-400 text-[10px] sm:text-xs group-hover:text-blue-500 text-center px-1">
                  + Upload {key}
                </span>
              )}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleImageChange(e, key)}
              />
            </label>
          ))}
        </div>


        {/* Room details */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          {/* Room Type */}
          <div>
            <label className="text-gray-800 font-medium text-sm">Room Type</label>
            <select
              value={input.roomType}
              onChange={(e) =>
                setInput({
                  ...input,
                  roomType: e.target.value,
                })
              }
              className="border border-gray-300 mt-1 rounded-lg p-2 w-full text-sm focus:ring-2 focus:ring-blue-400 outline-none"
            >
              <option value="">Select Room Type</option>
              <option value="Single Bed">Single Bed</option>
              <option value="Double Bed">Double Bed</option>
              <option value="Luxury Room">Luxury Room</option>
              <option value="Family Suite">Family Suite</option>
            </select>
          </div>

          {/* Price per Night */}
          <div>
            <label className="text-gray-800 font-medium text-sm">Price per Night</label>
            <input
              type="number"
              name="pricePerNight"
              value={input.pricePerNight}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400 outline-none"
              required
            />
          </div>
        </div>


        {/* Amenities */}
        <div className="mt-6">
          <h3 className="text-gray-800 font-semibold mb-2 text-sm">Amenities</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Object.keys(input.amenities).map((amenity, index) => (
              <label
                key={index}
                className="flex items-center gap-2 p-2 border rounded-md cursor-pointer hover:bg-blue-50 transition text-sm"
              >
                <input
                  type="checkbox"
                  checked={input.amenities[amenity]}
                  onChange={() => handleAmenityChange(amenity)}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">{amenity}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end mt-8">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition shadow-md w-full sm:w-auto"
          >
            Add Room
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddRoom;
