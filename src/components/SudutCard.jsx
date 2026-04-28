import React, { useState } from "react";
import "../styles/SudutCard.css";

function SudutCard({ data }) {
  const [angle, setAngle] = useState(45);

  return (
    <div className="sudut-card" style={{ background: data.warna }}>
      <h2>{data.symbol} {data.title}</h2>
      <p>{data.deskripsi}</p>

      <div className="simulasi-sudut">
        {/* Garis dasar */}
        <div className="garis dasar"></div>
        {/* Garis putar */}
        <div
          className="garis putar"
          style={{ transform: `rotate(${angle}deg)` }}
        ></div>
        {/* Label sudut */}
        <div className="label-sudut">{Math.round(angle)}°</div>
      </div>

      <input
        type="range"
        min="0"
        max={data.maxAngle}
        value={angle}
        onChange={(e) => setAngle(e.target.value)}
        className="slider-sudut"
      />

      <p className="instruksi">Geser untuk mengubah besar sudut 🔄</p>
    </div>
  );
}

export default SudutCard;
