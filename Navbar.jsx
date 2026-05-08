import React from 'react'

const Navbar = () => {
  return (
     <nav className='flex justify-around bg-blue-900 text-white py-2'>
        <div className="logo">
            <span className='font-bold text-xl mx-9'>Todo List</span>
        </div>
     </nav>
  )
}

export default Navbar