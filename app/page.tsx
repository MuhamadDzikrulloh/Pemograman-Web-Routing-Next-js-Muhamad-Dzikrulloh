import { PortfolioModal } from "@/components/portfolio-modal";

export default function HomePage() {
  return (
    <section className="hero">
      <article className="panel hero-copy">
        <span className="kicker">Next.js Routing Landing Page</span>
        <h1>
          Muhamad Dzikrulloh
          <br />
          Crafting clean digital experiences.
        </h1>
        <p className="lead">
          Projek ini menampilkan landing page modern dengan routing 4 halaman, animasi sederhana,
          dan modal interaktif. Kontennya disusun dari latar belakang kuliah saya di Universitas
          Teknologi Bandung, Teknik Informatika, serta pengalaman di UI/UX, graphic design, frontend,
          backend, dan fullstack development.
        </p>
        <PortfolioModal />
        <div className="stat-grid">
          <div className="stat">
            <strong>3+ Tahun</strong>
            <span>UI/UX, Graphic Design, dan Frontend Development</span>
          </div>
          <div className="stat">
            <strong>2 Tahun</strong>
            <span>Berlanjut ke Backend dan Fullstack Development</span>
          </div>
          <div className="stat">
            <strong>4 Page</strong>
            <span>Home, About, Project, dan Contact</span>
          </div>
        </div>
      </article>

      <aside className="panel visual-card">
        <div className="orb one" />
        <div className="orb two" />
        <p className="kicker">Profile snapshot</p>
        <div className="stacked-lines" aria-hidden="true">
          <div className="line long" />
          <div className="line mid" />
          <div className="line short" />
        </div>
        <div className="hero-badge">Modern UI, intuitive flow, strong visual direction.</div>
      </aside>
    </section>
  );
}