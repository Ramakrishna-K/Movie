// import React from 'react'

// import { Link } from "react-router-dom"
// function MovieCards() {
//   return (
//     <div>MovieCards</div>
//   )
// }

// export default MovieCards


// src/components/MovieCards.jsx
import React from "react";
import { Link } from "react-router-dom";

function MovieCards({ movie }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", borderRadius: "8px" }}>
      <img
        src={movie.Poster}
        alt={movie.Title}
        style={{ width: "100%", height: "300px", objectFit: "cover" }}
      />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      <Link to={`/movie/${movie.imdbID}`}>View Details</Link>
    </div>
  );
}

export default MovieCards;  // ✅ default export
