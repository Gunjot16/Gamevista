import React, { useEffect } from 'react';

export default function GetById({ gamebyid , selctedgenre}) { // Correct prop name
  useEffect(() => {
    console.log("gameList", gamebyid);
  }, [gamebyid]);

  return (
    <div>
    <h2 className=' font-bold text-[30px] dark:text-white mt-4' > {selctedgenre} Games </h2>
    <div className=' grid grid-col-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-7'>

      {gamebyid.map((item) => ( // Added return statement
        <div key={item.id} className=' bg-gray-600 rounded-xl p-3 pb-5 h-full hover:scale-110 transition-all ease-in-out duration-300 cursor-pointer'>
          <img src={item.background_image} className=' w-full h-[70%]  rounded-xl object-cover'  /> {/* Added alt attribute */}
          <h2 className=' font-bold dark:text-white'>{item.name}</h2>
          <h2 className=' pb-2 text-gray-400'>⭐{item.rating} 💬 {item.reviews_count}</h2>
        </div>
      ))}
    </div>
    </div>
  );
}
