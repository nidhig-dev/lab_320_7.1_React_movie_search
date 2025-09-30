import { useState,useEffect } from 'react'
import './App.css';
import Form from './components/Form.jsx';
import MovieDisplay from './components/MovieDisplay.jsx';
import axios from "axios";

//http://www.omdbapi.com/?i=tt3896198&apikey=c049a0b6
function App() {
  const[movie,setMovie]= useState([]);
  const apiKey ="c049a0b6";
  const movieList=["Clueless","Pardes","Swades","Titanic","The Matrix","Avengers"]
  //function to get movie
    async function getMovie(searchTerm){
      try{      
      console.log(searchTerm);
      const response = await axios.get(`http://www.omdbapi.com/?apikey=${apiKey}&t=${searchTerm}`)
      setMovie(response.data);
      }
      catch(err){``
        console.error(err.message);
      }
    }    
  useEffect(()=>{
    const index=Math.floor(Math.random() * movieList.length);
    const randomMovie = movieList[index];
    getMovie(randomMovie);  
  },[]);

  return (
    <div className="App">
    <MovieDisplay movie={movie}/>
    <Form movieSearch={getMovie}/>
    </div>
  )
}

export default App
