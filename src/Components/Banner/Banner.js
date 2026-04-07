import React, { useEffect, useState } from 'react'
import axios from 'axios' 
import './Banner.css'
import {API_KEY,imageURL} from '../../Constants/constants'
function Banner() {
  const [movie, setMovie]=useState();
  useEffect((id) => {
  axios
    .get(
      `https://api.themoviedb.org/3/discover/movie?language=en-US&with_genres=28&api_key=${API_KEY}`
    )
    .then((response) => {
      const movies = response.data.results;

      if (movies && movies.length > 0) {
        const randomIndex = Math.floor(Math.random() * movies.length);
        console.log('Random movie:', movies[randomIndex]);
        setMovie(movies[randomIndex]);
      }
      
      
    })
    .catch((err) => {
      console.error('Error fetching movies:', err);
    });
}, []);

  
  return (
    
    <div
    style={{backgroundImage:`url(${movie ? imageURL+movie.backdrop_path : ''})`}} 
    className='banner'>
        <div className="content">
            <h1 className="title">{movie ? movie.title:''}</h1>
            <div className="banner_buttons">
                <button className="button">Play</button>
                <button className="button">My list</button>
            </div>
            <h1 className="description">{movie ? movie.overview : ''}</h1>
        </div>
        <div className="fade_bottom">
            
        </div>
    </div>
  )
}

export default Banner