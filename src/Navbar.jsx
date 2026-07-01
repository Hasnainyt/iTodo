import React from 'react'

const Navbar = ({ showCompleted, onToggle }) => {
  return (
    <nav className='flex justify-between bg-green-300 text-black font-bold py-2'>
      <div className="text-center font-bold text-2xl mx-7 my-1">
        ITODO
      </div>

      <ul className='flex justify-center gap-9 text-xl text-black' >
        <li onClick={() => onToggle(true)} className='cursor-pointer hover:font-bold transition-all'>HOME</li>
        <li onClick={() => onToggle(false)} className='cursor-pointer hover:font-bold transition-all'>COMPLETED TASKS</li>
      </ul>

    </nav>
  )
}

export default Navbar
