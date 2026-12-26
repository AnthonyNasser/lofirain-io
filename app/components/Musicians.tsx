"use client";

import { useState } from "react";
import Image from "next/image";
import Phone from "./Phone";

const musicians = [
  { id: "mallow", name: "Mallow", genre: "Lo-fi hip-hop", detail: "A fingerpicked guitar riff drifts in and out of warm electric piano chords." },
  { id: "kumo", name: "Kumo", genre: "Lo-fi jazz", detail: "Piano and muted trumpet trade little phrases over walking bass and brushed drums." },
  { id: "momo", name: "Momo", genre: "Lo-fi koto", detail: "A flute answers the gentle bend of a plucked koto string." },
  { id: "pip", name: "Pip", genre: "Lo-fi bossa nova", detail: "Nylon-string guitar skips ahead of the beat while flute and keys take turns on the melody." },
  { id: "neo", name: "Neo", genre: "Lo-fi techno", detail: "Glassy synth notes fall like raindrops over a steady kick and a deep bass pulse." },
] as const;

export default function Musicians() {
  const [selected, setSelected] = useState<(typeof musicians)[number]>(musicians[1]);
  return (
    <section id="musicians" aria-labelledby="musician-title">
      <div className="split">
        <div className="musician-copy">
          <h2 id="musician-title" className="section-title">Meet the musicians.</h2>
          <p className="lede">
            Each cloud has a different sound. Choose a musician to preview
            their stage and see what they play.
          </p>
          <div className="musician-list" role="group" aria-label="Musician previews">
            {musicians.map((cloud) => (
              <button
                type="button"
                key={cloud.id}
                aria-pressed={selected === cloud}
                onClick={() => setSelected(cloud)}
              >
                <Image src={`/ios-2.0/${cloud.id}-cloud.webp`} width={64} height={64} alt="" />
                <strong>{cloud.name}</strong>
                <span>{cloud.genre}</span>
                <span className="check" aria-hidden="true">✓</span>
              </button>
            ))}
          </div>
          <p className="playing-style" aria-live="polite" aria-atomic="true">
            <strong>{selected.name} · {selected.id === "mallow" || selected.id === "kumo" ? "Free" : "Premium"}</strong><br />
            {selected.detail}
          </p>
        </div>
        <div className={`portrait ${selected.id}`}>
          <Phone screen={selected.id} />
        </div>
      </div>
    </section>
  );
}
