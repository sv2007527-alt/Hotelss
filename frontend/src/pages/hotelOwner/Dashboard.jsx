import React, { useState } from 'react'
import Title from '../../controllers/Title'
import { FaCalendarCheck, FaDollarSign } from "react-icons/fa";

const dashboardDummyData = {
  totalBookings: "3",
  totalRevenue: "$ 5000",
  bookings: [
    {
      username: "Sumit",
      roomType: "3BHK",
      totalPrice: "$5500",
      paymentStatus: "Completed"
    },
    {
      username: "John Doe",
      roomType: "Deluxe Room",
      totalPrice: "$200",
      paymentStatus: "Pending"
    },
    {
      username: "Jane Smith",
      roomType: "Suite",
      totalPrice: "$350",
      paymentStatus: "Completed"
    },
    {
      username: "Sumit",
      roomType: "3BHK",
      totalPrice: "$5500",
      paymentStatus: "Completed"
    },
    {
      username: "John Doe",
      roomType: "Deluxe Room",
      totalPrice: "$200",
      paymentStatus: "Pending"
    },
    {
      username: "Jane Smith",
      roomType: "Suite",
      totalPrice: "$350",
      paymentStatus: "Completed"
    }
  ]
};

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(dashboardDummyData);

  return (
    <div>
      <Title align='left' font='outfit' title='Dashboard' subtitle='Monitor your room listings , track bookings and analyze
      revenue-all in one place. Stay upadate with real-time insights to ensure smooth operaions.' />

      <div className='flex gap-2 my-8'>
  <div className='bg-gray-300 border border-gray-300 rounded flex p-2 pr-4 items-center'>
    <FaCalendarCheck className='max-sm:hidden h-6 w-6 text-blue-500' />
    <div className='flex flex-col ml-2 font-medium'>
      <p className='text-blue-500 text-base'>Total Bookings</p>
      <p className='text-gray-600 text-sm'>{dashboard.totalBookings}</p>
    </div>
  </div>

  <div className='bg-gray-300 border border-gray-300 rounded flex p-2 pr-4 items-center'>
    <FaDollarSign className='max-sm:hidden h-6 w-6 text-green-500' />
    <div className='flex flex-col ml-2 font-medium'>
      <p className='text-blue-500 text-base'>Total Revenue</p>
      <p className='text-gray-600 text-sm'>{dashboard.totalRevenue}</p>
    </div>
  </div>
</div>


      <h2 className='text-xl text-blue-950/70 font-medium mb-5'>Recent Bookings</h2>

      <div className='w-full max-w-3xl border border-gray-300 rounded-lg overflow-hidden mb-8'>
        {/* Scrollable body */}
        <div className='max-h-[50vh] overflow-y-auto'>
          <table className='w-full border-collapse'>
            <thead className='bg-gray-300 sticky top-0 z-10'>
              <tr>
                <th className='py-3 px-4 text-gray-800 font-medium'>User Name</th>
                <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Room Name</th>
                <th className='py-3 px-4 text-gray-800 font-medium text-center'>Total Amount</th>
                <th className='py-3 px-4 text-gray-800 font-medium text-center'>Payment Status</th>
              </tr>
            </thead>

            <tbody className='text-sm'>
              {dashboard.bookings.map((item, index) => (
                <tr key={index}>
                  <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                    {item.username}
                  </td>
                  <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>
                    {item.roomType}
                  </td>
                  <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-center'>
                    {item.totalPrice}
                  </td>
                  <td className={`py-3 px-4 border-t border-gray-300 text-center font-medium ${item.paymentStatus === "Completed" ? "text-green-600" : "text-yellow-600"
                    }`}>
                    {item.paymentStatus}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

export default Dashboard
