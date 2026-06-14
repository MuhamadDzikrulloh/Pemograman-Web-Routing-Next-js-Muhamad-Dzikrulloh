"use client";

import { useState } from "react";

export function PortfolioModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="actions">
        <button type="button" className="button" onClick={() => setOpen(true)}>
          Show modal
        </button>
        <a className="button-secondary" href="/project">
          Lihat project
        </a>
      </div>

      {open ? (
        <div className="modal-backdrop" role="presentation" onClick={() => setOpen(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}>
            <div className="close-row">
              <button type="button" className="icon-button" aria-label="Close modal" onClick={() => setOpen(false)}>
                ×
              </button>
            </div>
            <p className="kicker">Interactive profile card</p>
            <h3 id="modal-title">Muhamad Dzikrulloh</h3>
            <p className="lead">
              Saya mahasiswa Teknik Informatika Universitas Teknologi Bandung dengan pengalaman lebih dari
              3 tahun di UI/UX Design, Graphic Design, dan Frontend Development. Saat ini saya juga
              berkembang ke Backend dan Fullstack Development.
            </p>
            <div className="tag-row">
              <span className="tag">UI/UX</span>
              <span className="tag">Frontend</span>
              <span className="tag">Backend</span>
              <span className="tag">Fullstack</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}