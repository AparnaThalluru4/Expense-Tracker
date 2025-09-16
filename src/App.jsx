import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import MovieIndex from './movieSearch/MovieIndex';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <MovieIndex />
    </BrowserRouter>
  );
}

export default App;
