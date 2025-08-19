import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Home from './Pages/Home'
import Header from './Components/Header'
import { ThemeContext } from './Context/ThemeContext'

function App() {
  const [Theme , setTheme] = useState('dark');
  useEffect(()=>{
    setTheme(localStorage.getItem('Theme')?localStorage.getItem('Theme'):'dark')
  },[])
  return (
    <ThemeContext.Provider value={{Theme, setTheme}}>
      <div className={`${Theme} 
      ${Theme == 'dark'?'bg-black text-white':null} min-h-[100vh]`}>
    <Header/>
    <Home/>
   </div>
    </ThemeContext.Provider>

  )
}

export default App
