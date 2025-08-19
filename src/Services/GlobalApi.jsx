import axios from 'axios';

const key = "7286f7f468a34275aa37f0b641ce1d44";
const axiosInstance = axios.create({
  baseURL: 'https://api.rawg.io/api'
});

const getGenreList = () => {
  return axiosInstance.get(`/genres?key=${key}`);
};
const getAllGames = () => {
  return axiosInstance.get(`/games?key=${key}`);
}
const getAllGamesbyId = (id) => {
  return axiosInstance.get(`/games?key=${key}&genres=${id}`);
};


export default {
  getGenreList,
  getAllGames,
  getAllGamesbyId
};
