import React from "react";
import Navbar from "../components/Navbar";

function BookingSuccess() {
  return (
    <>
      <Navbar />
      <div className="container text-center mt-5">
        <h2 className="text-success">🎉 Booking Confirmed!</h2>
        <p>Your tickets have been successfully booked.</p>
      </div>
    </>
  );
}

export default BookingSuccess;
