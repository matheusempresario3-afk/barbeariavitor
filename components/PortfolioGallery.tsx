"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { portfolioImages } from "@/lib/siteConfig";

export function PortfolioGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeImage = activeIndex === null ? null : portfolioImages[activeIndex];

  const closeLightbox = () => setActiveIndex(null);

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null
        ? current
        : (current - 1 + portfolioImages.length) % portfolioImages.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === null ? current : (current + 1) % portfolioImages.length
    );
  };

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex]);

  return (
    <>
      <div className="gallery-grid">
        {portfolioImages.map((image, index) => (
          <button
            aria-label={`Abrir foto: ${image.alt}`}
            className={`gallery-card gallery-card--${image.size}`}
            key={image.id}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <Image
              alt={image.alt}
              className="gallery-card__image"
              fill
              sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 360px"
              src={image.src}
              style={{ objectPosition: image.objectPosition }}
            />
            <span className="gallery-card__shade" />
            <span className="gallery-card__content">
              <span>{image.category}</span>
              <strong>{image.caption}</strong>
            </span>
          </button>
        ))}
      </div>

      {activeImage ? (
        <div aria-label="Foto ampliada do portfólio" aria-modal="true" className="lightbox" role="dialog">
          <button
            aria-label="Fechar visualização ampliada"
            className="lightbox__backdrop"
            onClick={closeLightbox}
            type="button"
          />
          <div className="lightbox__panel">
            <button
              aria-label="Fechar"
              className="lightbox__close"
              onClick={closeLightbox}
              type="button"
            >
              <X aria-hidden="true" size={22} />
            </button>
            <button
              aria-label="Foto anterior"
              className="lightbox__nav lightbox__nav--prev"
              onClick={showPrevious}
              type="button"
            >
              <ChevronLeft aria-hidden="true" size={26} />
            </button>
            <figure className="lightbox__figure">
              <Image
                alt={activeImage.alt}
                className="lightbox__image"
                fill
                sizes="92vw"
                src={activeImage.src}
                style={{ objectPosition: activeImage.objectPosition }}
              />
              <figcaption>
                <span>{activeImage.category}</span>
                <strong>{activeImage.caption}</strong>
              </figcaption>
            </figure>
            <button
              aria-label="Próxima foto"
              className="lightbox__nav lightbox__nav--next"
              onClick={showNext}
              type="button"
            >
              <ChevronRight aria-hidden="true" size={26} />
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
