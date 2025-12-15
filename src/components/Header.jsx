import React from 'react'
import Body from './Body'
import hospital from "../assets/hospital.png";

const Header = () => {
  return (

    <div className='flex justify-between items-center shadow-lg bg-amber-200'>

      <div className='flex justify-between w-20 p-2 ml-125 items-center mt-6'>
        <img className='flex'
          src={hospital} alt="hospital logo" />

      </div>

      <div>
        <h1 className="absolute left-1/2 -translate-x-1/2 font-extrabold font text-xl">
          Multicare Hospital
        </h1>

      </div>

    </div>


  )
}

export default Header