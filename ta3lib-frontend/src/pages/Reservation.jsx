import React, { useState } from "react";
import "../styless/Reservation.css";

const Reservation = () => {
  const [date, setDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("https://ta3lib.onrender.com/api/allpoin/appoin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ date }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Erreur");
      }

      alert("تم حجز الموعد بنجاح ✅");
      setDate("");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="reservation-container">
      <h1 className="title">🫙 حجز موعد</h1>

      <form onSubmit={handleSubmit} className="form">
        <label>اختر التاريخ والوقت</label>

        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button type="submit">حجز</button>
      </form>
    </div>
  );
};

export default Reservation;