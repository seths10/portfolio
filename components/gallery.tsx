"use client";

import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import Image, { type StaticImageData } from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import one from "@/public/images/memo/1.jpg";
import two from "@/public/images/memo/2.jpg";
import three from "@/public/images/memo/3.jpg";
import four from "@/public/images/memo/4.jpg";
import five from "@/public/images/memo/5.jpg";
import six from "@/public/images/memo/6.jpg";
import seven from "@/public/images/memo/7.jpeg";
import eight from "@/public/images/memo/8.jpg";
import nine from "@/public/images/memo/9.jpg";
import ten from "@/public/images/memo/10.jpg";
import eleven from "@/public/images/memo/11.jpg";
import twelve from "@/public/images/memo/12.jpg";
import thirteen from "@/public/images/memo/13.jpeg";
import "./gallery.css";

type Photo = { image: StaticImageData; alt: string; tilt: number; wide?: boolean; position?: string };

const photos: Photo[] = [
  { image: one, tilt: -1.2, alt: "Workshop group gathered in a lecture hall", wide: true },
  { image: eight, tilt: 1.8, alt: "Three participants sharing a desk by the windows", position: "30% 50%" },
  { image: two, tilt: -2.2, alt: "Attendees following along on laptops near the front of the hall" },
  { image: three, tilt: 1.4, alt: "Students at their desks during a practical session" },
  { image: thirteen, tilt: -1, alt: "A group photo beneath the projection screen", wide: true, position: "50% 60%" },
  { image: ten, tilt: 1.6, alt: "Two smiling attendees beside an open laptop" },
  { image: eleven, tilt: -2, alt: "Students helping one another at a row of laptops", position: "70% 50%" },
  { image: nine, tilt: 1.8, alt: "A participant editing a portrait on a laptop" },
  { image: four, tilt: -1.4, alt: "Group portrait behind the projector and presenter’s laptop" },
  { image: seven, tilt: 1.2, alt: "Wide view of the class facing the projector", wide: true, position: "50% 40%" },
  { image: twelve, tilt: -1, alt: "Group standing by a projected presentation and a whiteboard", wide: true },
  { image: five, tilt: -2, alt: "Presenter explaining a slide in a classroom" },
  { image: six, tilt: 1.8, alt: "A projected coding demo seen from the back row" },
];

const teaser = [0, 5, 6];
const all = photos.map((_, i) => i);
const pad = (n: number) => String(n).padStart(2, "0");

export function Gallery({ preview = false }: { preview?: boolean }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const step = (by: number) => setIndex(i => ((i ?? 0) + by + photos.length) % photos.length);
  const photo = index === null ? null : photos[index];

  return (
    <div className="gallery">
      <div className={preview ? "bento preview" : "bento"}>
        {(preview ? teaser : all).map(i => {
          const { image, alt, tilt, wide, position } = photos[i];
          return (
            <button
              key={i}
              type="button"
              className="tile"
              style={{ gridArea: `p${i}`, "--tilt": tilt } as CSSProperties}
              aria-haspopup="dialog"
              onClick={event => {
                opener.current = event.currentTarget;
                flushSync(() => setIndex(i));
                viewer.current?.showModal();
              }}
            >
              <span className="tile-photo">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  placeholder="blur"
                  sizes={wide ? "(max-width: 760px) 92vw, (max-width: 1179px) 45vw, 560px" : "(max-width: 760px) 46vw, (max-width: 1179px) 23vw, 280px"}
                  style={{ objectFit: "cover", objectPosition: position }}
                />
                <span className="tile-caption" aria-hidden>{alt}</span>
                {!preview && <span className="tile-fig" aria-hidden>{pad(i + 1)}</span>}
              </span>
            </button>
          );
        })}
      </div>
      <dialog
        ref={viewer}
        className="viewer"
        aria-label="Community photos"
        onClose={() => {
          setIndex(null);
          opener.current?.focus();
        }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
      >
        {photo && index !== null && (
          <>
            <div className="viewer-bar">
              <span className="viewer-count">Fig. {pad(index + 1)} <span>/ {pad(photos.length)}</span></span>
              <button type="button" className="viewer-button" aria-label="Close photo viewer" onClick={() => viewer.current?.close()}>
                <X size={20} aria-hidden />
              </button>
            </div>
            <figure className="viewer-figure">
              <div
                className="viewer-frame"
                onPointerDown={event => {
                  swipe.current = { x: event.clientX, y: event.clientY };
                }}
                onPointerUp={event => {
                  const start = swipe.current;
                  swipe.current = null;
                  if (!start) return;
                  const dx = event.clientX - start.x;
                  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(event.clientY - start.y)) step(dx < 0 ? 1 : -1);
                }}
              >
                <Image
                  key={index}
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  placeholder="blur"
                  draggable={false}
                  sizes="(max-width: 760px) 100vw, 86vw"
                  style={{ objectFit: "contain" }}
                />
              </div>
              <figcaption aria-live="polite">{photo.alt}</figcaption>
            </figure>
            <button type="button" className="viewer-button prev" aria-label="Previous photo" onClick={() => step(-1)}>
              <ArrowLeft size={20} aria-hidden />
            </button>
            <button type="button" className="viewer-button next" aria-label="Next photo" onClick={() => step(1)}>
              <ArrowRight size={20} aria-hidden />
            </button>
          </>
        )}
      </dialog>
    </div>
  );
}
