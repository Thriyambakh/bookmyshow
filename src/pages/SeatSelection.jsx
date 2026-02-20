import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";


function SeatSelection() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState([]);
  const location = useLocation();
const { movie, selectedDate, selectedTime } = location.state || {};

<div className="mb-3">
  <h4>{movie?.title}</h4>
  <p>
    📅 {selectedDate} | 🕒 {selectedTime}
  </p>
</div>


  const seats = Array.from({ length: 70 }, (_, i) => i + 1);

  const toggleSeat = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  return (
  <>
    <Navbar />

    <div className="container mt-4 text-center">
      <h3>Select Seats</h3>

     
      <div className="my-4">
        <div
          style={{
            height: "40px",
            background: "linear-gradient(to bottom, #ccc, #999)",
            borderRadius: "50% / 100%",
            width: "80%",
            margin: "0 auto",
          }}
        ></div>
        <p className="mt-2 fw-bold">SCREEN</p>
      </div>

      
      <div className="d-flex flex-wrap justify-content-center">
        {seats.map((seat) => (
          <button
            key={seat}
            className={`btn m-2 ${
              selectedSeats.includes(seat)
                ? "btn-success"
                : "btn-outline-secondary"
            }`}
            style={{ width: "50px" }}
            onClick={() => toggleSeat(seat)}
          >
            {seat}
          </button>
        ))}
      </div>

   
      <div className="mt-4">
        <h5>Selected Seats: {selectedSeats.join(", ")}</h5>

        <button
          className="btn btn-danger mt-2"
          onClick={() => navigate("/success")}
          disabled={selectedSeats.length === 0}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  </>
);

}
export default SeatSelection;
