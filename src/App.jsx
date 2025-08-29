// import React from 'react'
// // import './App.css'
// import { Routes, Route } from "react-router-dom"
// import Header from './components/Header'
// import MovieList from './components/MovieList'
// import MovieDetails from './components/MovieDetails'
// function App() {

//   return (
//     <>
//       <Header />

//       <Routes>
//         <Route path='/' element={<MovieList />} />
//         <Route path="/movie/:id" element={<MovieDetails />} />

//       </Routes>
//     </>
//   )
// }

// export default App

// // App.js
// import React, { useState } from "react";
// import { Routes,Route } from "react-router-dom";
// // import Header from ".com/Header";
// // import MovieList from "./MovieList";
// // import MovieDetails from "./MovieDetails";
// import Header from './components/Header'
// import MovieList from './components/MovieList'
// import MovieDetails from './components/MovieDetails'



// function App() {
//   const [movies, setMovies] = useState([]);   // state in parent
//   const [searchTerm, setSearchTerm] = useState("");

//   return (
//     <>
//           <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} setMovies={setMovies} />

//     <Routes>
//         <Route path="/" element={<MovieList movies={movies} />} />
//         <Route path="/movie/:id" element={<MovieDetails />} />
//     </Routes>
//     </>
//   );
// }

// export default App;

// src/App.js
import React, { useState, useEffect } from "react";
import {  Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const API_KEY = "cc1c0687"; // replace with your real key

  // ✅ Load some default movies on home page
  useEffect(() => {
    async function fetchDefaultMovies() {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=avengers`);
      const data = await res.json();
      setMovies(data.Search || []);
    }
    fetchDefaultMovies();
  }, []);

  return (
    <>
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        setMovies={setMovies}
      />

      <Routes>
        {/* Home page shows movie list */}
        <Route path="/" element={<MovieList movies={movies} />} />

        {/* Details page */}
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
      </>
  );
}

export default App;
