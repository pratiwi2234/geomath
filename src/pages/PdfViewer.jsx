import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function PdfViewer() {

  const location = useLocation();
  const navigate = useNavigate();

  const file = location.state?.file;

  if (!file) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>File tidak ditemukan</h2>

        <button
          onClick={() => navigate(-1)}
          style={{
            marginTop: "20px",
            padding: "10px 20px"
          }}
        >
          🔙 Kembali
        </button>

      </div>
    );
  }

  return (

    <div style={{ padding: "20px", textAlign: "center" }}>

      <button
        onClick={() => navigate(-1)}
        style={{
          padding: "10px 20px",
          marginBottom: "20px"
        }}
      >
        🔙 Kembali
      </button>

      <h2>📄 Materi Pembelajaran</h2>

      <iframe
        src={file}
        title="Materi PDF"
        width="90%"
        height="700px"
        style={{
          border: "1px solid #ccc",
          borderRadius: "10px"
        }}
      />

    </div>

  );
}

export default PdfViewer;