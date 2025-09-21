import React from 'react'
import Title from '../controllers/Title.jsx'

// Dummy booking data
const bookingsDummyData = [
  {
    id: 1,
    hotelName: "Deluxe Ocean View",
    hotelImage: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1000&q=80",
    address: "Miami Beach, USA",
    checkIn: "2025-09-10 14:00",
    checkOut: "2025-09-12 11:00",
    guests: 2,
    totalPrice: 500,
    paymentStatus: "Paid",
  },
  {
    id: 2,
    hotelName: "Executive Business Room",
    hotelImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
    address: "New York City, USA",
    checkIn: "2025-10-05 15:00",
    checkOut: "2025-10-07 12:00",
    guests: 1,
    totalPrice: 360,
    paymentStatus: "Pending",
  },
]

const MyBookings = () => {
  return (
    <div className='py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32'>
      <Title
        title="My Bookings"
        subtitle="Easily manage your past, current, and upcoming hotel reservations in one place. Plan your trip seamlessly with just a few clicks."
        align='left'
      />

      <div className='max-w-6xl mt-8 w-full'>
        {/* Header for desktop */}
        <div className='hidden md:grid md:grid-cols-[3fr_2fr_2fr] w-full border-b border-gray-300 font-medium text-base py-3'>
          <div>Hotels</div>
          <div>Date & Time</div>
          <div>Guests & Price</div>
        </div>

        {/* Booking items */}
        <div className='flex flex-col gap-4 mt-4'>
          {bookingsDummyData.map((booking) => (
            <div
              key={booking.id}
              className='flex flex-col md:flex-row md:items-center justify-between border rounded-lg shadow-sm p-4 md:p-6 gap-4'
            >
              {/* Hotel info */}
              <div className='flex items-center gap-5 md:w-1/3'>
                <img
                  src={booking.hotelImage}
                  alt={booking.hotelName}
                  className='w-60 h-30 rounded-lg object-cover'
                />
                <div>
                  <h3 className='font-semibold text-gray-800'>{booking.hotelName}</h3>
                  <p className='text-sm text-gray-500'>{booking.address}</p>
                </div>
              </div>

              {/* Check-in / Check-out */}
              <div className='md:w-/3 flex flex-col text-sm text-gray-600'>
                <p><span className='font-medium'>Check-in:</span> {booking.checkIn}</p>
                <p><span className='font-medium'>Check-out:</span> {booking.checkOut}</p>
              </div>

              {/* Guests & Price + Payment */}
              <div className='md:w-1/3 text-sm md:text-base font-medium text-gray-800 '>
                <p><span className='font-medium'>Guests:</span> {booking.guests}</p>
                <p><span className='font-medium'>Total Price:</span> ${booking.totalPrice}</p>

                {booking.paymentStatus === "Paid" ? (
                  <p className="text-green-600">Paid</p>
                ) : (
                  <div className="flex flex-col gap-2">
                    <p className="text-red-500">Pending</p>
                    <button className='px-4 py-1.5 text-xs border border-gray-400 rounded-full hover:bg-gray-50 transition-all cursor-pointer'>
                      Pay Now
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MyBookings
