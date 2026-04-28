import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/KelolaMateri.css";

function KelolaMateri() {

  const navigate = useNavigate();

  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [kelas, setKelas] = useState("");
  const [file, setFile] = useState(null);

  const [materiList, setMateriList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  /* ambil data materi dari localStorage */
  useEffect(() => {

    const data = JSON.parse(localStorage.getItem("materi")) || [];
    setMateriList(data);

  }, []);


  /* memilih file */
  const handleFileChange = (e) => {

    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    /* batasi ukuran file 5MB */
    if (selectedFile.size > 5000000) {
      alert("Ukuran file maksimal 5MB");
      return;
    }

    setFile(selectedFile);
  };


  /* upload atau update materi */
  const handleSubmit = (e) => {

    e.preventDefault();

    if (!judul || !kelas) {
      alert("Judul dan kategori harus diisi");
      return;
    }

    let fileURL = null;
    let namaFile = null;

    if (file) {
      fileURL = URL.createObjectURL(file);
      namaFile = file.name;
    }

    const materiBaru = {
      judul: judul,
      deskripsi: deskripsi,
      kelas: kelas,
      file: fileURL,
      namaFile: namaFile
    };

    let updatedMateri = [...materiList];

    if (editIndex !== null) {

      updatedMateri[editIndex] = materiBaru;
      setEditIndex(null);

    } else {

      updatedMateri.push(materiBaru);

    }

    setMateriList(updatedMateri);

    localStorage.setItem(
      "materi",
      JSON.stringify(updatedMateri)
    );

    resetForm();
  };


  /* reset form */
  const resetForm = () => {

    setJudul("");
    setDeskripsi("");
    setKelas("");
    setFile(null);

  };


  /* edit materi */
  const handleEdit = (index) => {

    const materi = materiList[index];

    setJudul(materi.judul);
    setDeskripsi(materi.deskripsi);
    setKelas(materi.kelas);

    setEditIndex(index);

  };


  /* hapus materi */
  const handleDelete = (index) => {

    const confirmDelete = window.confirm(
      "Apakah yakin ingin menghapus materi ini?"
    );

    if (!confirmDelete) return;

    const updatedMateri = materiList.filter(
      (_, i) => i !== index
    );

    setMateriList(updatedMateri);

    localStorage.setItem(
      "materi",
      JSON.stringify(updatedMateri)
    );

  };


  return (

    <div className="kelola-container">

      <h1 className="judul-kelola">Kelola Materi</h1>

      <p className="deskripsi-kelola">
        Upload materi geometri yang akan ditampilkan pada dashboard siswa.
      </p>


      {/* FORM INPUT */}
      <form className="form-materi" onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Judul Materi"
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
        />

        <textarea
          placeholder="Deskripsi Materi"
          value={deskripsi}
          onChange={(e) => setDeskripsi(e.target.value)}
        />

        <select
          value={kelas}
          onChange={(e) => setKelas(e.target.value)}
        >

          <option value="">Pilih Kategori</option>
          <option value="sejarah">Sejarah Geometri</option>
          <option value="kelas5">Kelas V</option>
          <option value="kelas6">Kelas VI</option>

        </select>

        <input
          type="file"
          onChange={handleFileChange}
        />

        <button className="btn-upload">

          {editIndex !== null
            ? "Update Materi"
            : "Upload Materi"}

        </button>

      </form>


      {/* DAFTAR MATERI */}
      <div className="materi-list">

        {materiList.length === 0 ? (

          <p>Belum ada materi yang diupload.</p>

        ) : (

          materiList.map((materi, index) => (

            <div key={index} className="materi-card">

              <h3>{materi.judul}</h3>

              <p>{materi.deskripsi}</p>

              <p>
                <b>Kategori:</b> {materi.kelas}
              </p>

              {materi.file && (

                <a
                  href={materi.file}
                  download={materi.namaFile}
                >
                  📥 Download File
                </a>

              )}

              <div className="btn-group">

                <button
                  className="btn-edit"
                  onClick={() => handleEdit(index)}
                >
                  Edit
                </button>

                <button
                  className="btn-delete"
                  onClick={() => handleDelete(index)}
                >
                  Hapus
                </button>

              </div>

            </div>

          ))

        )}

      </div>


      {/* tombol kembali */}
      <button
        className="btn-kembali"
        onClick={() => navigate("/dashboard/guru")}
      >

        ⬅ Kembali ke Dashboard Guru

      </button>

    </div>

  );

}

export default KelolaMateri;