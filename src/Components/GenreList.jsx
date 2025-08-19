import React, { useEffect, useState } from 'react';
import GlobalApi from '../Services/GlobalApi';

export default function GenreList({Genreid , selctedgenre}) {
  useEffect(() => {
    getGenreList();
  }, []);
  const [genrelist , setGenreList] = useState([])
  const [activeindex , setActiveIndex] = useState(0)
  const getGenreList = async () => {
    try {
      const resp = await GlobalApi.getGenreList(); // Assuming getGenreList returns a Promise
      console.log(resp.data.results);
      setGenreList(resp.data.results)
    } catch (error) {
      console.error('Error fetching genre list:', error);
    }
  };

 return(
  <div>
    <h2 className=' text-[30px]  font-bold  mb-1' >Genre</h2>
    {genrelist.map((item , index) =>(
      
      <div 
      onClick={()=>{
        {setActiveIndex(index) ; Genreid(item.id); selctedgenre(item.name)}
      }}
      className={` flex gap-2 items-center mb-2 cursor-pointer hover:bg-gray-300 p-2 rounded-lg group hover:dark:bg-gray-500
      ${activeindex == index ? `bg-gray-300 dark:bg-gray-500` : null}`
      }>
        <img src={item.image_background} className=' w-[50px] h-[40px] object-cover rounded-lg  group-hover:scale-110 transition-all ease-in-out duration-300' ></img>
        <h3 className=' dark:text-white text-[15px] group-hover:font-bold  transition-all ease-out duration-200 '>{item.name}</h3>
      </div>
    ))}
  </div>
 );
}
