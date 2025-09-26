import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <nav className='bg-gray-800 font-bold text-2xl  p-4 text-white flex item-center justify-between'>Bus Booking Application
       <div>        <Link to={"/book/:busId"} className='text-xl text-blue-200 '>Booking Form</Link>
                <Link to={"history"} className='text-xl text-blue-200 mx-6'>Booking History</Link>
</div>
      </nav>
    </div>
  )
}

export default Navbar
