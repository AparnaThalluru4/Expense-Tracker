import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import axios from 'axios';
import MovieHome from './MovieHome';
import MovieDetail from './MovieDetail';

const MovieIndex = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    
    const saved = localStorage.getItem("movies");
    if (saved) {
      setMovies(JSON.parse(saved));
    } else {
      axios.get('/movies.json')
        .then((response) => {
          setMovies(response.data);
          localStorage.setItem("movies", JSON.stringify(response.data));
        })
        .catch((err) => console.error('Error fetching movies:', err));
    }
  }, []);


  const handleUpdateMovie = (id, updatedData) => {
    const updatedMovies = movies.map((movie, index) =>
      index === id ? { ...movie, ...updatedData } : movie
    );
    setMovies(updatedMovies);
    localStorage.setItem("movies", JSON.stringify(updatedMovies));
  };

  return (
    <Routes>
      <Route path="/" element={<MovieHome movies={movies} onUpdateMovie={handleUpdateMovie} />} />
      <Route path="/movie/:id" element={<MovieDetail movies={movies} />} />
    </Routes>
  );
};

export default MovieIndex;
