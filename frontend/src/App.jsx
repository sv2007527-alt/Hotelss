import React from 'react'
import { Routes, Route, useLocation } from "react-router-dom"; 
import Home from './pages/Home.jsx'
import Navbar from './controllers/Navbar.jsx'
import AllRooms from './pages/AllRooms.jsx'
import Footer from './controllers/Footer.jsx'
import RoomDetails from './pages/RoomDetails.jsx';
import MyBookings from './pages/MyBookings.jsx';
import HotelReg from './controllers/HotelReg.jsx';
import Layout from './pages/hotelOwner/Layout.jsx';
import OwnerNavbar from './controllers/hotelOwner/OwnerNavbar.jsx';
import Dashboard from './pages/hotelOwner/Dashboard.jsx';
import AddRoom from './pages/hotelOwner/AddRoom.jsx';
import ListRoom from './pages/hotelOwner/ListRoom.jsx';

const App = () => {
  const location = useLocation()
  const hideNavbar = location.pathname.startsWith("/owner");

  return (
    <div className='flex flex-col min-h-screen'>
      {/* Navbar (hidden on login/signup) */}
      {!hideNavbar && <Navbar />}
      {false && <HotelReg />}

      {/* Main Content */}
      <div className=" flex-grow pb-15">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<AllRooms />} />
          <Route path="/rooms/:id" element={<RoomDetails />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/owner" element={<Layout />}>
              <Route index  element={<Dashboard />} />
              <Route path="add-room" element={<AddRoom />} />
              <Route path="list-room" element={<ListRoom />} />
          </Route>
        </Routes>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
