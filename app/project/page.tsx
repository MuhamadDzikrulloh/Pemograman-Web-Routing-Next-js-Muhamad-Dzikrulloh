const projects = [
  {
    title: "Landing Page Personal",
    description:
      "Tampilan profil dengan hero section kuat, modal interaktif, dan navigasi halaman yang rapi.",
    tags: ["Next.js", "UI/UX", "Animation"],
  },
  {
    title: "Dashboard & UI System",
    description:
      "Konsep antarmuka untuk aplikasi internal dengan struktur komponen yang bersih dan mudah dipelihara.",
    tags: ["React", "Design System", "Frontend"],
  },
  {
    title: "Fullstack App Prototype",
    description:
      "Prototype yang menggabungkan frontend modern dengan backend, data validation, dan database.",
    tags: ["Node.js", "Laravel", "MySQL"],
  },
  {
    title: "Branding Visual Kit",
    description:
      "Desain grafis untuk kebutuhan media sosial, branding, dan materi visual pendukung aplikasi.",
    tags: ["Graphic Design", "Branding", "Content"],
  },
];

export default function ProjectPage() {
  return (
    <section className="section">
      <div className="panel card">
        <span className="kicker">Project highlights</span>
        <h2>Project yang merepresentasikan skill saya</h2>
        <p className="lead">
          Halaman ini menampilkan rangkuman project dan tipe pekerjaan yang cocok dengan kombinasi
          kemampuan saya di desain, frontend, backend, dan fullstack.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title} data-index={`0${index + 1}`}>
            <h3>{project.title}</h3>
            <p className="lead">{project.description}</p>
            <div className="tag-row">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}