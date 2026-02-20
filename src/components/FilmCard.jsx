import React from "react";
import { Link } from "react-router-dom";

function FilmCard({ movie }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow">
        <img src={movie.image} className="card-img-top" alt={movie.title} style={{
    width: "100%",
    height: "500px",
    objectFit: "cover"
  }} />
        <div className="card-body">
          <h5>{movie.title}</h5>
          <p>⭐ {movie.rating}</p>
          <Link to={`/movie/${movie.id}`} className="btn btn-danger w-100">
            Book movie
          </Link>
        </div>
      </div>
    </div>
  );
}

export default FilmCard;
