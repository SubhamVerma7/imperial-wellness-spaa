
"use client";

import "./RelocationModal.css";
import { useEffect } from "react";
import Image from "next/image";
import { Sparkles, MapPin } from "lucide-react";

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
    >
      <div className="relocation-modal">

        {/* Corner Decorations */}
        <span className="modal-corner corner-tl" />
        <span className="modal-corner corner-tr" />
        <span className="modal-corner corner-bl" />
        <span className="modal-corner corner-br" />

        {/* Logo */}
        <div className="modal-brand">
          <Image
            src="/images/branding/horizontal_logo.png"
            alt="Imperial Wellness Spa"
            width={190}
            height={75}
            priority
            className="brand-logo"
          />
        </div>

        {/* Label */}
        <div className="announcement-label">
          <span />
          <Sparkles size={13} />
          A NEW CHAPTER BEGINS
          <Sparkles size={13} />
          <span />
        </div>

        {/* Main Heading */}
        <h1 id="relocation-heading" className="modal-title">
          A New Beginning
          <span>Awaits You.</span>
        </h1>

        <div className="gold-divider">
          <Sparkles size={17} />
        </div>

        {/* Relocation */}
        <div className="location-icon">
          <MapPin size={22} strokeWidth={1.5} />
        </div>

        <h2 className="relocation-heading">
          We're Relocating!
        </h2>

        <p className="modal-description">
          Imperial Wellness Spa is moving to a
          beautiful new destination.
        </p>

        {/* Highlight */}
        <div className="highlight-message">
          <Sparkles size={15} />
          <span>New Location. Coming Soon.</span>
          <Sparkles size={15} />
        </div>

        <p className="closing-message">
          Thank you for being part of our journey.
          <br />
          We can't wait to welcome you again!
        </p>

        {/* Signature */}
        <div className="modal-footer">
          <span />
          <p>With love, Team Imperial</p>
        </div>

      </div>
    </div>
  );
}
