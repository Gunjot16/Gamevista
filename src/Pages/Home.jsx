import React, { useEffect, useState } from 'react';
import GenreList from '../Components/GenreList';
import GlobalApi from '../Services/GlobalApi';
import Banner from '../Components/Banner';
import Trending from '../Components/Trending';
import GetById from '../Components/GetById';

export default function Home() {
  const [allGamesList, setAllGames] = useState([]);
  const [gameById, setGameById] = useState([]);
  const [selctedgenre , setGenre] = useState('Action')
  useEffect(() => {
    getAllGamesList();
    getGameById(specificGameId); // Pass specificGameId to getGameById
    
  }, []); // Empty dependency array for initial mount

  const specificGameId = 4; // ID to fetch specific game

  const getAllGamesList = async () => {
    try {
      const resp = await GlobalApi.getAllGames();
      console.log(resp.data.results);
      setAllGames(resp.data.results);
    } catch (error) {
      console.error('Error fetching all games:', error);
    }
  };

  const getGameById = async (id) => {
    console.log("id" + id)
    try {
      const resp = await GlobalApi.getAllGamesbyId(id);
      console.log(resp.data.results);
      setGameById(resp.data.results);
    } catch (error) {
      console.error(`Error fetching game with ID ${id}:`, error);
    }
  };

  return (
    <div className='grid grid-cols-4 px-5'>
      <div className='h-full hidden md:block'>
        <GenreList Genreid={(Genreid) => getGameById(Genreid)} selctedgenre={(name) => setGenre(name)}/>
      </div>
      <div className='col-span-4 md:col-span-3 mx-2'>
        {allGamesList.length > 0 ? (
          <div>
            <Banner gameBanner={allGamesList[0]} />
            <Trending gameList={allGamesList} />
            {gameById.length > 0 ? (
              <GetById gamebyid={gameById} selctedgenre ={selctedgenre} /> // Pass correct prop name
            ) : (
              <p>Loading specific game...</p>
            )}
          </div>
        ) : (
          <p>Loading all games...</p>
        )}
      </div>
    </div>
  );
}
