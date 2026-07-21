import { useState } from "react";

import "./App.css";

function App() {

  const [search, setSearch] = useState("");

  const [movies, setMovies] = useState([]);

  const API_KEY = "YOUR_OMDB_API_KEY"; // Replace with your actual OMDB API key

  const searchMovies = async () => {

    if (!search) return;

    const response = await fetch(

      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`

    );

    const data = await response.json();

    if (data.Search) {

      setMovies(data.Search);

    } else {

      setMovies([]);

    }

  };

  return (

    <div className="container">

      <h1>Movie Search App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search for movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={searchMovies}>Search</button>
      </div> 

      <div className="movies">
        {movies.map((movie) =>  ( 
          <div key={movie.imdbID} className="movie-card"> 
            <img src={movie.Poster} alt={movie.Title} />

            <h3>{movie.Title} </h3>

            <p>{movie.Year}</p>

            <p>{movie.Type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
