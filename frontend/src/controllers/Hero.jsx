import React from 'react'
import { FaCalendar, FaSearch } from 'react-icons/fa'

const Hero = () => {
    const cities = ["New York", "Paris", "Tokyo", "Dubai", "London", "Sydney"]

    return (
        <div
            className="flex flex-col items-start justify-center 
             w-full h-screen text-white
             bg-[url('https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1000&q=80')]
             bg-no-repeat bg-cover bg-center overflow-x-hidden"
        >

            {/* Overlay for readability */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Content aligned left */}
            <div className="relative z-10 text-left text-white px-6 md:px-16 lg:px-24 max-w-3xl">
                <p className="bg-[#49B9FF]/70 px-4 py-1.5 rounded-full text-sm md:text-base inline-block">
                    The Ultimate Hotel Experience
                </p>

                <h1 className="font-playfair text-2xl sm:text-4xl md:text-4xl lg:text-5xl font-bold mt-6 leading-tight">
                    Discover Your Perfect Gateway Destination
                </h1>

                <p className="mt-4 text-sm sm:text-base md:text-lg opacity-90">
                    Unparalleled luxury and comfort await at the world's most exclusive
                    hotels and resorts. Start your journey today.
                </p>

                {/* Search Form */}
                <form className="bg-white text-gray-700 rounded-md px-3 py-3 flex flex-col md:flex-row md:flex-wrap gap-3 mt-6 text-xs sm:text-sm w-full max-w-2xl">
                    {/* Destination */}
                    <div className="flex-1 min-w-[140px]">
                        <label htmlFor="destinationInput" className="flex items-center gap-2 text-xs font-medium">
                            <FaCalendar className="h-3.5" />
                            Destination
                        </label>
                        <input
                            list="destinations"
                            id="destinationInput"
                            type="text"
                            className="w-full rounded border border-gray-200 px-2 py-1.5 mt-1 outline-none text-xs"
                            placeholder="Type here"
                            required
                        />
                        <datalist id="destinations">
                            {cities.map((city, index) => (
                                <option value={city} key={index} />
                            ))}
                        </datalist>
                    </div>

                    {/* Check In */}
                    <div className="flex-1 min-w-[120px]">
                        <label htmlFor="checkIn" className="flex items-center gap-2 text-xs font-medium">
                            <FaCalendar className="h-3.5" />
                            Check in
                        </label>
                        <input
                            id="checkIn"
                            type="date"
                            className="w-full rounded border border-gray-200 px-2 py-1.5 mt-1 outline-none text-xs"
                        />
                    </div>

                    {/* Check Out */}
                    <div className="flex-1 min-w-[120px]">
                        <label htmlFor="checkOut" className="flex items-center gap-2 text-xs font-medium">
                            <FaCalendar className="h-3.5" />
                            Check out
                        </label>
                        <input
                            id="checkOut"
                            type="date"
                            className="w-full rounded border border-gray-200 px-2 py-1.5 mt-1 outline-none text-xs"
                        />
                    </div>

                    {/* Guests */}
                    <div className="flex-1 min-w-[90px]">
                        <label htmlFor="guests" className="text-xs font-medium">Guests</label>
                        <input
                            min={1}
                            max={10}
                            id="guests"
                            type="number"
                            className="w-full rounded border border-gray-200 px-2 py-1.5 mt-1 outline-none text-xs"
                            placeholder="0"
                        />
                    </div>

                    {/* Search Button */}
                    <div className="flex-1 min-w-[100px] flex items-end">
                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-1.5 rounded bg-black py-2 px-3 text-white text-xs"
                        >
                            <FaSearch className="h-3.5" />
                            <span>Search</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Hero
