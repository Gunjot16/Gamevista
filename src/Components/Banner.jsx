import React, { useEffect } from 'react';

function Banner({ gameBanner }) {
  useEffect(() => {
    console.log(gameBanner);
  }, [gameBanner]);

  return (
    <div className='relative'>
      <div className='absolute bottom-0 w-full bg-gradient-to-t from-slate-900 to-transparent p-5 rounded-xl'>
        <h2 className='text-2xl md:text-4xl text-white font-bold'>{gameBanner.name}</h2>
        <button className='bg-blue-700 text-white px-4 py-2 rounded-lg mt-2'>Get Now</button>
      </div>
      <img    

        src={gameBanner.background_image}
        alt={gameBanner.name}
        className='h-[170px] md:h-[320px] w-full object-cover rounded-xl mt-[20px] '
      />
    </div>
  );
}

export default Banner;
