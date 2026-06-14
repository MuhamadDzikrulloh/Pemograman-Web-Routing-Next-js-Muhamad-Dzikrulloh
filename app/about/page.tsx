const capabilities = [
  "UI/UX Design",
  "Graphic Design",
  "Frontend Development",
  "Backend Development",
  "Fullstack Development",
];

const tools = ["Vue.js", "React.js", "Laravel", "PHP", "Node.js", "Tailwind CSS", "Bootstrap", "MySQL", "PostgreSQL", "XAMPP"];

export default function AboutPage() {
  return (
    <section className="section about-grid">
      <article className="panel card">
        <span className="kicker">About me</span>
        <h2>Profil dan latar belakang</h2>
        <p className="lead">
          Saya Muhamad Dzikrulloh, mahasiswa Universitas Teknologi Bandung jurusan Teknik Informatika.
          Fokus utama saya adalah membuat antarmuka yang modern, intuitif, dan menarik bagi pengguna.
        </p>
        <p className="lead">
          Selama lebih dari 3 tahun saya berkecimpung di UI/UX Design, Graphic Design, dan Frontend
          Development. Dalam 2 tahun terakhir saya memperluas kemampuan ke sisi Backend hingga
          Fullstack Development untuk membangun produk yang lebih utuh.
        </p>
        <div className="feature-grid">
          {capabilities.map((item) => (
            <div className="feature" key={item}>
              <strong>{item}</strong>
            </div>
          ))}
        </div>
      </article>

      <aside className="panel card">
        <span className="kicker">Tools & Stack</span>
        <h2>Teknologi yang saya gunakan</h2>
        <div className="tag-row">
          {tools.map((tool) => (
            <span className="tag" key={tool}>
              {tool}
            </span>
          ))}
        </div>
        <div className="timeline-item" style={{ marginTop: 18 }}>
          <h3>Tujuan saya</h3>
          <p className="lead">
            Menggabungkan desain visual, pengalaman pengguna, dan implementasi teknis agar website
            terasa profesional sekaligus mudah digunakan.
          </p>
        </div>
      </aside>
    </section>
  );
}