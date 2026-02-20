import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import movies from "../Movies";
import Navbar from "../components/Navbar";

function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find(m => m.id === parseInt(id));

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const showTimes = ["10:00 AM", "1:30 PM", "4:30 PM", "8:00 PM"];

  if (!movie) {
    return <h3>Movie Not Found</h3>;
  }

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-4">
            <img src={movie.image} className="img-fluid" alt={movie.title} />
          </div>

          <div className="col-md-8">
            <h2>{movie.title}</h2>
            <p>⭐ {movie.rating}</p>
            <p>{movie.description}</p>

           
            <div className="mt-3">
              <label className="form-label fw-bold">Select Date:</label>
              <input
                type="date"
                className="form-control w-50"
                value={selectedDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>

         
            <div className="mt-3">
              <label className="form-label fw-bold">Select Show Time:</label>
              <div>
                {showTimes.map((time, index) => (
                  <button
                    key={index}
                    className={`btn m-2 ${
                      selectedTime === time
                        ? "btn-danger"
                        : "btn-outline-danger"
                    }`}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

           
            <Link
              to={`/seats/${movie.id}`}
              state={{ movie, selectedDate, selectedTime }}
              className="btn btn-danger mt-3"
              style={{
                pointerEvents:
                  selectedDate && selectedTime ? "auto" : "none",
                opacity: selectedDate && selectedTime ? 1 : 0.5
              }}
            >
              Confirm Tickets
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default MovieDetails;
