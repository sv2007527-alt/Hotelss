import { UserButton } from '@clerk/clerk-react'
import React from 'react'
import { Link } from 'react-router-dom'

const OwnerNavbar = () => {
  return (
    <div
      className="fixed top-0 left-0 w-full flex items-center justify-between border-gray-300 
                 px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 border-b
                 z-50 py-4 md:py-6 bg-white"
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <span className="text-2xl font-bold tracking-wide text-gray-800">
          Roomora
        </span>
        {/* Decorative dot */}
        <div className="w-3 h-3 rounded-full bg-gray-800" />
      </Link>
      <UserButton />
    </div>
  )
}

export default OwnerNavbar
