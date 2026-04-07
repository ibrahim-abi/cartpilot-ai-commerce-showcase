"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import type { Slide } from "@/lib/site-data";

type HomeSliderProps = {
  slides: Slide[];
};

export function HomeSlider({ slides }: HomeSliderProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(id);
  }, [slides.length]);

  const slide = slides[index];
  const positionLabel = `Slide ${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;

  return (
    <section className="slider-panel">
      <div className="slider-topbar">
        <div className="slider-window">
          <span />
          <span />
          <span />
          <p>CartPilot Product Preview</p>
        </div>
        <div className="slider-tabs" aria-label="Homepage highlights">
          {slides.map((item, itemIndex) => (
            <button
              key={item.title}
              type="button"
              className={itemIndex === index ? "active" : ""}
              onClick={() => setIndex(itemIndex)}
            >
              {item.eyebrow}
            </button>
          ))}
        </div>
      </div>

      <div key={slide.title} className="slider-scene">
        <div className="slider-stage">
          <div className="slider-visual">
            <div className="slider-image-wrap">
              <Image src={slide.image} alt={slide.alt} width={960} height={720} priority className="slider-image" />
            </div>
            <p className="slider-caption">{slide.caption}</p>
          </div>

          <div className="slider-sidecard">
            <div className="slider-sidecard-head">
              <p className="eyebrow">{slide.eyebrow}</p>
              <span className="slider-position">{positionLabel}</span>
            </div>
            <h3>{slide.title}</h3>
            <p>{slide.description}</p>
            <div className="slider-stats-grid">
              {slide.stats.map((stat) => (
                <article key={stat}>
                  <strong>{stat}</strong>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="slider-bottom-grid">
          {slide.bullets.map((bullet, bulletIndex) => (
            <article key={bullet} className="slider-bullet-card">
              <span>{`0${bulletIndex + 1}`}</span>
              <p>{bullet}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="slider-footer">
        <div className="slider-controls" aria-label="Homepage slide controls">
          {slides.map((item, itemIndex) => (
            <button
              key={item.title}
              type="button"
              className={itemIndex === index ? "active" : ""}
              onClick={() => setIndex(itemIndex)}
              aria-label={`Show slide ${itemIndex + 1}`}
            />
          ))}
        </div>
        <div className="slider-actions">
          <button type="button" className="slider-nav" onClick={() => setIndex((index - 1 + slides.length) % slides.length)}>
            Prev
          </button>
          <button type="button" className="slider-nav" onClick={() => setIndex((index + 1) % slides.length)}>
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
