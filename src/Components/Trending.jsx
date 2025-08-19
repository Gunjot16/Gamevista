import React, { useEffect } from 'react'

export default function ({gameList}) {
  useEffect(()=>{
    console.log(gameList)
  },[])
  return (
    <div className='mt-5 hidden md:block'>
      <h2 className=' font-bold text-[30px] dark:text-white'>Trending Games</h2>
    <div className=' hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-5 mt-5'>
     {gameList.map((item ,index)=> index < 4 && (
      <div className='  bg-gray-600 rounded-lg group hover:scale-110 transition-all ease-in-out duration-300 cursor-pointer' >
         <img src={item.background_image} className=' h-[270px] rounded-t-lg object-cover '/>
         <h2 className='dark:text-white text-[15px] font-bold p-2'>{item.name}</h2>
      </div>
     ))}
    </div>
    </div>
  )
}
