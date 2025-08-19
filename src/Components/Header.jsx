import React, { useContext, useEffect, useState } from 'react'
import mainlogo from './../assets/Images/mainlogo.png'
import { HiMagnifyingGlass , HiMiniMoon , HiMiniSun  } from "react-icons/hi2";
import { ThemeContext } from '../Context/ThemeContext';


export default function Header() {
  const [Toggle , setToggle] = useState(true);
  const {Theme , setTheme} = useContext(ThemeContext)

  useEffect(()=>{
    console.log("theme", Theme)
  },[])

  return (
    <div className='flex p-1 m-0 items-center'>
      <img src= {mainlogo} width={50} height={50} />
      <div className='flex bg-slate-300 p-1 w-full items-center m-5 rounded-full'>
        <HiMagnifyingGlass/>
        <input type="text" className=' w-118 px-2 bg-transparent outline-none' placeholder='search here '/>
      </div>
      <div>
  {Theme === 'light' ? (
    <HiMiniMoon
      className='text-[25px] bg-slate-200 text-black rounded-full p-1 m-1 cursor-pointer'
      onClick={() => {
        if (Theme === 'light') {
          setTheme('dark');
          localStorage.setItem('Theme', 'dark');
        } else {
          setTheme('light');
          localStorage.setItem('Theme', 'light');
        }
      }}
    />
  ) : (
    <HiMiniSun
      className='text-[25px] bg-slate-200 text-black rounded-full p-1 m-1 cursor-pointer'
      onClick={() => {
        if (Theme === 'light') {
          setTheme('dark');
          localStorage.setItem('Theme', 'dark');
        } else {
          setTheme('light');
          localStorage.setItem('Theme', 'light');
        }
      }}
    />
  )}
</div>

    </div>
  )
}
