import Hero from "@/components/Hero";
import SkillCard from "@/components/SkillCard";
import Kartu from "@/components/Kartu";

const hobi = ["Bermain game", "Mendengarkan musik", "Boxing"];

const rencana = [
  "Belajar HTML dan CSS setiap hari",
  "Membuat proyek website sederhana",
  "Berlatih JavaScript",
  "Mempublikasikan proyek di GitHub",
];

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Desain poster dengan Canva", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" },
];

const jadwal = [
  { hari: "Senin", waktu: "19.00 - 20.00", kegiatan: "Belajar HTML dan CSS" },
  { hari: "Rabu", waktu: "19.00 - 20.00", kegiatan: "Latihan JavaScript" },
  { hari: "Sabtu", waktu: "09.00 - 10.00", kegiatan: "Mengerjakan proyek website" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Hero
        nama="M.Ali Al-Fatih"
        tagline="Siswa kelas X SMK Brantas Karangkates, calon Junior Web Developer di Kelas Industri UBIG."
      />

      <div className="mt-10 grid gap-6">
        <Kartu judul="Tentang Saya">
          <p>
            Saya tinggal di Malang dan senang mencoba hal baru di dunia
            teknologi. Saya ingin membuat website yang bermanfaat untuk sekolah
            dan UMKM di sekitar rumah.
          </p>
        </Kartu>

        <div className="grid gap-6 md:grid-cols-2">
          <Kartu judul="Hobi">
            <ul className="list-disc pl-5">
              {hobi.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Kartu>

          <Kartu judul="Cita-cita">
            <ol className="list-decimal pl-5">
              {rencana.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </Kartu>
        </div>

        <Kartu judul="Keahlian">
          <div className="grid gap-4 md:grid-cols-3">
            {skills.map((skill) => (
              <SkillCard key={skill.nama} nama={skill.nama} level={skill.level} />
            ))}
          </div>
          <p className="mt-4 text-xs text-gray-600">
            Jumlah skill: {skills.length}
          </p>
        </Kartu>

        <Kartu judul="Jadwal Belajar">
          <table className="w-full text-left">
            <thead className="bg-utama text-white">
              <tr>
                <th className="p-2">Hari</th>
                <th className="p-2">Waktu</th>
                <th className="p-2">Kegiatan</th>
              </tr>
            </thead>
            <tbody>
              {jadwal.map((baris) => (
                <tr key={baris.hari} className="border-b border-gray-200">
                  <td className="p-2">{baris.hari}</td>
                  <td className="p-2">{baris.waktu}</td>
                  <td className="p-2">{baris.kegiatan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Kartu>
      </div>
    </main>
  );
}