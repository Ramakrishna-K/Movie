// import React from 'react'

// function MovieDetails() {
//   return (
//     <div>MovieDetails</div>
//   )
// }

// export default MovieDetails

// MovieDetails.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const API_KEY = "cc1c0687";

  useEffect(() => {
    async function fetchMovie() {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`);
      const data = await res.json();
      setMovie(data);
    }
    fetchMovie();
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h2>{movie.Title}</h2>
      <img src={movie.Poster} alt={movie.Title} />
      <p><b>Year:</b> {movie.Year}</p>
      <p><b>Genre:</b> {movie.Genre}</p>
      <p><b>Plot:</b> {movie.Plot}</p>
    </div>
  );
}

export default MovieDetails;
