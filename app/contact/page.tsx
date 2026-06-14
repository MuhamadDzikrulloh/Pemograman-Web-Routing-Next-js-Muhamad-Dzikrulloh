export default function ContactPage() {
  return (
    <section className="section contact-grid">
      <article className="panel contact-card">
        <span className="kicker">Contact</span>
        <h2>Hubungi saya untuk kerja sama</h2>
        <p className="lead">
          Jika diperlukan untuk tugas, presentasi, atau kebutuhan portofolio, halaman ini bisa dipakai
          sebagai penutup routing agar totalnya menjadi 4 page.
        </p>
        <div className="timeline-item">
          <h3>Email</h3>
          <p className="lead">muhamad.dzikrulloh@example.com</p>
        </div>
        <div className="timeline-item">
          <h3>Bidang kerja</h3>
          <p className="lead">UI/UX, Frontend, Backend, dan Fullstack Development</p>
        </div>
      </article>

      <form className="panel contact-form">
        <span className="kicker">Quick message</span>
        <h2>Kirim pesan singkat</h2>
        <div className="form-field">
          <label htmlFor="name">Nama</label>
          <input id="name" name="name" type="text" placeholder="Nama kamu" />
        </div>
        <div className="form-field">
          <label htmlFor="message">Pesan</label>
          <textarea id="message" name="message" placeholder="Tulis pesan di sini..." />
        </div>
        <button type="button" className="button">
          Kirim pesan
        </button>
      </form>
    </section>
  );
}