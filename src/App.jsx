import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import DashboardSiswa from "./components/DashboardSiswa";
import DashboardGuru from "./components/DashboardGuru";
import MateriGeometri from "./components/MateriGeometri";
import MateriSejarah from "./components/MateriSejarah";
import MateriBangunDatar from "./components/MateriBangunDatar/MateriBangunDatar";
import MateriBangunRuang from "./components/MateriBangunRuang/MateriBangunRuang";
import MateriSudut from "./components/MateriSudut";
import ProfilSiswa from "./components/ProfilSiswa";
import Logout from "./components/Logout";
import Register from "./components/Register";
import BerlatihSudut from "./components/BerlatihSudut";
import ArenaBertanding from "./components/ArenaBertanding";
import BerlatihBangunDatar from "./components/BerlatihBangunDatar";
import BerlatihBangunRuang from "./components/BerlatihBangunRuang";
import GeometriKelas5 from "./components/GeometriKelas5";
import GeometriKelas6 from "./components/GeometriKelas6";
import ProgresSiswa from "./components/ProgresSiswa";
import DataProgresSiswa from "./components/DataProgresSiswa";
import KelolaMateri from "./components/KelolaMateri";
import KelolaArena from "./components/KelolaArena";
import ProfilGuru from "./components/ProfilGuru";
import Kelas5 from "./pages/kelas5";
import Kelas6 from "./pages/Kelas6";
import PdfViewer from "./pages/PdfViewer";
import ArenaKuis from "./components/ArenaKuis";
import Leaderboard from "./components/Leaderboard";

// ✅ Import semua bangun datar
import Segitiga from "./components/MateriBangunDatar/Segitiga";
import Trapesium from "./components/MateriBangunDatar/Trapesium";
import JajarGenjang from "./components/MateriBangunDatar/JajarGenjang";
import SegiLima from "./components/MateriBangunDatar/SegiLima";
import Persegi from "./components/MateriBangunDatar/Persegi";
import PersegiPanjang from "./components/MateriBangunDatar/PersegiPanjang";
import Lingkaran from "./components/MateriBangunDatar/Lingkaran";
import LayangLayang from "./components/MateriBangunDatar/LayangLayang";
import BelahKetupat from "./components/MateriBangunDatar/BelahKetupat";

import Kubus from "./components/MateriBangunRuang/Kubus";
import Balok from "./components/MateriBangunRuang/Balok";
import Prisma from "./components/MateriBangunRuang/Prisma";
import Limas from "./components/MateriBangunRuang/Limas";
import Tabung from "./components/MateriBangunRuang/Tabung";
import Kerucut from "./components/MateriBangunRuang/Kerucut";
import Bola from "./components/MateriBangunRuang/Bola";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard/siswa" element={<DashboardSiswa />} />
      <Route path="/dashboard/guru" element={<DashboardGuru />} />
      <Route path="/materi/geometri" element={<MateriGeometri />} />
      <Route path="/materi/sejarah" element={<MateriSejarah />} />
      <Route path="/bangun-datar" element={<MateriBangunDatar />} />
      <Route path="/bangun-ruang" element={<MateriBangunRuang />} />
      <Route path="/sudut" element={<MateriSudut />} />
      <Route path="/profil/siswa" element={<ProfilSiswa />} />
      <Route path="/login" element={<Logout />} />
      <Route path="/register" element={<Register />} />
      <Route path="/arena/sudut" element={<BerlatihSudut />} />
      <Route path="/arena" element={<ArenaBertanding />} />
      <Route path="/arena/bangun-datar" element={<BerlatihBangunDatar />} />
      <Route path="/arena/kelas5" element={<GeometriKelas5 />} />
      <Route path="/arena/kelas6" element={<GeometriKelas6 />} />
      <Route path="/arena/bangun-ruang" element={<BerlatihBangunRuang />} />
      <Route path="/progres" element={<ProgresSiswa />} />
      <Route path="/data-progres" element={<DataProgresSiswa />} />
      <Route path="/kelola-materi" element={<KelolaMateri />} />
      <Route path="/kelola-arena" element={<KelolaArena />} />
      <Route path="/profil-guru" element={<ProfilGuru />} />
      <Route path="/kelas5" element={<Kelas5 />} />
      <Route path="/kelas6" element={<Kelas6 />} />
      <Route path="/pdf-viewer" element={<PdfViewer />} />
      <Route path="/lihat-materi" element={<PdfViewer />} />
      <Route path="/arena/kuis" element={<ArenaKuis />} />
      <Route path="/leaderboard" element={<Leaderboard />} />

      {/* Bangun Datar Detail */}
      <Route path="/bangun-datar/segitiga" element={<Segitiga />} />
      <Route path="/bangun-datar/trapesium" element={<Trapesium />} />
      <Route path="/bangun-datar/jajar-genjang" element={<JajarGenjang />} />
      <Route path="/bangun-datar/segilima" element={<SegiLima />} />
      <Route path="/bangun-datar/persegi" element={<Persegi />} />
      <Route path="/bangun-datar/persegi-panjang" element={<PersegiPanjang />} />
      <Route path="/bangun-datar/lingkaran" element={<Lingkaran />} />
      <Route path="/bangun-datar/layang-layang" element={<LayangLayang />} />
      <Route path="/bangun-datar/belah-ketupat" element={<BelahKetupat />} />

      <Route path="/bangun-ruang/kubus" element={<Kubus />} />
      <Route path="/bangun-ruang/balok" element={<Balok />} />
      <Route path="/bangun-ruang/prisma" element={<Prisma />} />
      <Route path="/bangun-ruang/limas" element={<Limas />} />
      <Route path="/bangun-ruang/tabung" element={<Tabung />} />
      <Route path="/bangun-ruang/kerucut" element={<Kerucut />} />
      <Route path="/bangun-ruang/bola" element={<Bola />} />


      {/* Route Default */}
      <Route
        path="*"
        element={
          <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Halaman tidak ditemukan</h2>
            <p>Periksa kembali alamat URL kamu ya.</p>
          </div>
        }
      />
    </Routes>
  );
}

export default App;
