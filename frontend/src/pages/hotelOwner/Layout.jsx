import React from 'react'
import OwnerNavbar from '../../controllers/hotelOwner/OwnerNavbar'
import { Outlet } from 'react-router-dom'
import Sidebar from '../../controllers/hotelOwner/Sidebar'

const Layout = () => {
  return (
    <div className='flex flex-col h-screen'>
      {/* Fixed Navbar */}
      <OwnerNavbar />

      {/* Content wrapper pushed down by navbar height */}
      <div className="flex h-full pt-[72px]">  
        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <div className='flex-1 p-4 md:px-10'>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Layout
