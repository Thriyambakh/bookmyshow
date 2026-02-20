import React from "react";
import movies from "../Movies";
import Navbar from "../components/Navbar";
import FilmCard from "../components/FilmCard";

function Home() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h3>Now Showing</h3>
        <div className="row">
          {movies.map(movie => (
            <FilmCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;
