// import React from 'react'
// import {Link} from "react-router-dom"

// function Header() {
//   return (
//     <Link to="/">Home</Link>
//   )
// }

// export default Header

// Header.js
import React from "react";

function Header({ searchTerm, setSearchTerm, setMovies }) {
  const API_KEY = "cc1c0687"; // get from http://www.omdbapi.com/

  const handleSearch = async (e) => {
    e.preventDefault();
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`);
    const data = await res.json();
    setMovies(data.Search || []);
  };

  return (
    <header style={{ padding: "1rem", background: "#eee" }}>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search movie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </header>
  );
}

export default Header;


