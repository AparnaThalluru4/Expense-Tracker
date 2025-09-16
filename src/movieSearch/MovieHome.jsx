import React, { useState, useEffect } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const MovieHome = ({ movies = [], onUpdateMovie }) => {
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({});
  const [searchQuery, setSearchQuery] = useState("");  
  
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  const [showWishlist, setShowWishlist] = useState(false);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const startEditing = (index, movie) => {
    setEditIndex(index);
    setEditData(movie);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const saveChanges = () => {
    onUpdateMovie(editIndex, editData);
    setEditIndex(null);
  };

  const addToWishlist = (movie) => {
    if (wishlist.some((m) => m.name === movie.name)) {
      alert(`${movie.name} is already in your Wishlist!`);
      return;
    }
    setWishlist([...wishlist, movie]);
  };

  const removeFromWishlist = (movie) => {
    setWishlist(wishlist.filter((m) => m.name !== movie.name));
  };

  const toggleWishlistView = () => {
    setShowWishlist(!showWishlist);
  };

  const baseMovies = showWishlist ? wishlist : movies;

  const displayedMovies = baseMovies.filter((movie) =>
    movie.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center p-5 bg-gray-200"> 
        <div className="text-3xl text-blue-600 font-semibold">Movies</div>

        <nav className="input-group border-blue-400 border rounded-lg flex items-center">
          <input type="text" placeholder="Search movies here..." className="p-2 outline-none" size={40} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          <MagnifyingGlassIcon className="h-6 w-6 text-blue-600 m-1" />
        </nav>

        <div className="flex items-center">
          <span className="font-medium mr-4 cursor-pointer" onClick={toggleWishlistView}>
            Wishlist
            {wishlist.length > 0 && (
              <span className="ml-1 bg-red-600 text-white rounded-full px-2 text-sm">
                {wishlist.length}
              </span>
            )}
          </span>
          <span className="font-medium">Login</span>
        </div>
      </div>

      <div className="grid md:grid-cols-5 gap-6 p-5">
        {displayedMovies && displayedMovies.length > 0 ? (
          displayedMovies.map((movie, index) => (
            <div key={index} className="bg-white p-5 border rounded-lg shadow-lg hover:scale-105 transition-transform duration-200">
              {editIndex === index ? (
                <div>
                  <input type="text" name="name" value={editData.name} onChange={handleChange} className="border p-1 w-full mb-2"/>
                  <input type="text" name="year" value={editData.year} onChange={handleChange} className="border p-1 w-full mb-2"/>
                  <input type="text" name="genre" value={editData.genre} onChange={handleChange} className="border p-1 w-full mb-2"/>
                  <input type="text" name="rating" value={editData.rating} onChange={handleChange} className="border p-1 w-full mb-2"/>
                  <textarea name="description" value={editData.description} onChange={handleChange} className="border p-1 w-full mb-2"/>
                  <button onClick={saveChanges} className="bg-green-600 text-white px-3 py-1 rounded-lg mr-2"> Save</button>
                  <button onClick={() => setEditIndex(null)} className="bg-gray-400 text-white px-3 py-1 rounded-lg">Cancel</button>
                </div>
              ) : (
                <>
                  <Link to={`/movie/${index}`} className="block">
                    <div className="font-bold text-xl text-blue-700 h-10 mb-2">
                      {movie?.name}
                    </div>
                    <div className="space-y-1 h-65 text-gray-700">
                      <div>
                        <span className="font-semibold">Year:</span> {movie?.year}
                      </div>
                      <div>
                        <span className="font-semibold">Genre:</span> {movie?.genre}
                      </div>
                      <div>
                        <span className="font-semibold">Rating:</span> {movie?.rating}
                      </div>
                      <div>
                        <span className="font-semibold">Views:</span> (movie?.views)
                      </div>
                      <div>
                        <span className="font-semibold">Description:</span> {movie?.description}
                      </div>
                    </div>
                  </Link>

                  <div className="text-center mt-4 h-10 flex justify-around">
                    {!showWishlist ? (
                      <button type="button" onClick={() => addToWishlist(movie)} className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700">Watch Later</button>
                    ) : (
                      <button type="button" onClick={() => removeFromWishlist(movie)} className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700"> Remove from Wishlist</button>
                    )}

                    <button onClick={() => startEditing(index, movie)} className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600">Edit</button>
                  </div>
                </>
              )}
            </div>
          ))
        ) : (
          <div className="col-span-full p-5 text-gray-600">
            {showWishlist
              ? 'Your Wishlist is empty.'
              : searchQuery
              ? `No movies found for "${searchQuery}"`
              : 'Loading movies or no movies found...'}
          </div>
        )}
      </div>

      
      {showWishlist && wishlist.length > 0 && (
        <div className="flex justify-center my-5">
          <button onClick={toggleWishlistView} className="bg-gray-500 text-white px-5 py-2 rounded-lg hover:bg-gray-600">Back to Home</button>
        </div>
      )}
    </div>
  );
};

export default MovieHome;
