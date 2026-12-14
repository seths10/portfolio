"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

const photos = [
  ["1.jpg", "Workshop group gathered in a lecture hall"],
  ["2.jpg", "Attendees following along on laptops near the front of the hall"],
  ["3.jpg", "Students at their desks during a practical session"],
  ["4.jpg", "Group portrait behind the projector and presenter’s laptop"],
  ["5.jpg", "Presenter explaining a slide in a classroom"],
  ["6.jpg", "A projected coding demo seen from the back row"],
  ["7.jpeg", "Wide view of the class facing the projector"],
  ["8.jpg", "Three participants sharing a desk by the windows"],
  ["9.jpg", "A participant editing a portrait on a laptop"],
  ["10.jpg", "Two smiling attendees beside an open laptop"],
  ["11.jpg", "Students helping one another at a row of laptops"],
  ["12.jpg", "Group standing by a projected presentation and a whiteboard"],
  ["13.jpeg", "A group photo beneath the projection screen"],
].map(([file, alt]) => ({ src: `/images/memo/${file}`, alt }));

export function Gallery() {
  const modal = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  function step(direction: number) {
    setIndex(current => ((current ?? 0) + direction + photos.length) % photos.length);
  }
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
        {photos.map(({ src, alt }, i) => (
          <button
            className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[var(--wash)]"
            key={src}
            aria-label={`Open photo ${i + 1}: ${alt}`}
            aria-haspopup="dialog"
            onClick={() => {
              setIndex(i);
              modal.current?.showModal();
            }}
          >
            <Image src={src} alt={alt} fill sizes="(max-width: 639px) 46vw, (max-width: 1240px) 29vw, 355px" className="object-cover" />
          </button>
        ))}
      </div>
      <dialog
        ref={modal}
        className="m-auto w-[94vw] max-w-4xl rounded-xl bg-[var(--surface)] p-4 text-[var(--text)] backdrop:bg-black/80"
        aria-label="Community photos"
        onClose={() => setIndex(null)}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
      >
        <div className="mb-3 flex items-center gap-3">
          <button className="round" aria-label="Previous photo" onClick={() => step(-1)}><ArrowLeft size={20} /></button>
          <button className="round" aria-label="Next photo" onClick={() => step(1)}><ArrowRight size={20} /></button>
          <span className="kicker">{(index ?? 0) + 1} / {photos.length}</span>
          <button className="round ml-auto" aria-label="Close gallery" onClick={() => modal.current?.close()}><X size={20} /></button>
        </div>
        {index !== null && (
          <figure>
            <div className="relative h-[min(60dvh,620px)]">
              <Image key={index} {...photos[index]} alt={photos[index].alt} fill sizes="(max-width: 960px) 94vw, 900px" className="object-contain" />
            </div>
            <figcaption className="mt-3 text-center text-sm" aria-live="polite">{photos[index].alt}</figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
