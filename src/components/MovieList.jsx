// import React from 'react'

// function MovieList() {
//   return (
//     <div>MovieList</div>
//   )
// }

// export default MovieList


// MovieList.js
// import React from "react";
// import MovieCards from "./MovieCards";

// function MovieList({ movies }) {
//   return (
//     <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", padding: "1rem" }}>
//       {movies.map((movie) => (
//         <MovieCards key={movie.imdbID} movie={movie} />
//       ))}
//     </div>
//   );
// }

// export default MovieList;


// src/components/MovieList.jsx
import React from "react";
import MovieCards from "./MovieCards";  // ✅ import default

function MovieList({ movies }) {
  if (!movies || movies.length === 0) {
    return <p style={{ padding: "1rem" }}>No movies found. Try searching!</p>;
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "1rem",
        padding: "1rem",
      }}
    >
      {movies.map((movie) => (
        <MovieCards key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;  // ✅ default export
