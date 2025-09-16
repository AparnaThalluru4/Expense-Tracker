import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const MovieDetail = ({ movies }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies[id];

  if (!movie) {
    return <div className="p-5 text-gray-600">Loading movie...</div>;
  }

  return (
    <div className="p-5 w-200 ">
      <div className="bg-white p-6 border rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-blue-700 mb-2">{movie.name}</h1>
        <p className="mb-2"><strong>Year:</strong> {movie.year}</p>
        <p className="mb-2"><strong>Genre:</strong> {movie.genre}</p>
        <p className="mb-2"><strong>Rating:</strong> {movie.rating}</p>
        <p className="mb-2"><strong>Views:</strong> {movie.views}</p>
        <p className="text-gray-800"><strong>Description:</strong> {movie.description}</p>
        <div>
          <button
            onClick={() => navigate("/")}
            className="bg-gray-300 px-4 py-2 rounded mb-2 mt-4 hover:bg-gray-400"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
