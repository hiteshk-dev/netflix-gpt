import React from 'react'

const VideTitle = () => {
  return (
    <div className='w-screen aspect-video absolute  text-white pt-80 pl-20 bg-gradient-to-r from-black'>
      <span className='text-6xl font-bold'>Elemental</span>
      <p className='w-1/3 pt-6'>Elemental is a 2023 American animated romantic comedy-drama film produced by Pixar Animation Studios</p>
      <div className='pt-4'>
      <button className='bg-white text-black font-bold text-xl py-3 px-5 rounded'>▶ Play</button>
      <button className='bg-gray-500 bg-opacity-40 mx-2  font-bold text-xl py-3 px-5 rounded'>See More</button>
        </div>
    </div>
  )
}

export default VideTitle
