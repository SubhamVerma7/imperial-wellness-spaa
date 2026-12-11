"use client";

import "./RelocationModal.css";
import { useEffect } from "react";
import Image from "next/image";

export default function RelocationModal() {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      className="relocation-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="relocation-heading"
      aria-describedby="relocation-description"
    >
      <div className="relocation-modal">
        <div className="modal-glow" aria-hidden="true" />

        <div className="modal-brand">
          <Image
            src="/images/branding/horizontal_logo.png"
            alt="Imperial Wellness Spa"
            width={220}
            height={100}
            priority
            className="brand-logo"
          />
        </div>

        <div className="gold-divider" aria-hidden="true">
          <span>✦</span>
        </div>

        <p className="announcement-label">A NEW CHAPTER BEGINS</p>

        <h1 id="relocation-heading" className="modal-title">
          We’re Moving
          <span>A beautiful new space awaits.</span>
        </h1>

        <div className="gold-line" aria-hidden="true" />

        <h2 className="relocation-heading">
          Imperial Wellness Spa is relocating
        </h2>

        <p id="relocation-description" className="modal-description">
          We’re preparing to welcome you to a new destination for rest,
          renewal, and exceptional care.
        </p>

        <div className="highlight-message">
          Our new location will be announced soon.
        </div>

        <p className="modal-description closing-message">
          Thank you for being part of the Imperial journey. We look forward
          to welcoming you again soon.
        </p>

        <footer className="modal-footer">
          <div className="footer-line" aria-hidden="true" />
          <p className="footer-signature">With gratitude, The Imperial Team</p>
        </footer>
      </div>
    </div>
  );
}
