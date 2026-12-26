import type { Metadata } from "next";
import Link from "next/link";
import { LegalHomeLink } from "../legal";
import { retiredTracks, tracks, type MusicCredit } from "./tracks";

export const metadata: Metadata = {
  title: "Music credits",
  description:
    "Explore the instrument samples behind LofiRain 2.0 and the artists, sources and licenses for music in earlier versions.",
  alternates: { canonical: "https://lofirain.io/music-credits" },
};

export default function MusicCredits() {
  return (
    <main className="legal-shell">
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-8 sm:py-8">
        <LegalHomeLink />

        <header className="mt-14 border-b border-ink/15 pb-8">
          <h1 className="section-title">Music credits</h1>
          <p className="lede mt-5">
            In LofiRain 2.0, each musician composes on your device. The app
            builds melodies, chords and rhythms from individual notes and
            drum hits as you listen.
          </p>
        </header>

        <section className="mt-10" aria-labelledby="instruments-title">
          <h2 id="instruments-title" className="text-2xl font-extrabold tracking-tight">
            The instruments in 2.0
          </h2>
          <p className="mt-3 max-w-2xl text-ink/70">
            We tuned and shaped recordings from four CC0 sample libraries
            to create the sounds of the five cloud musicians.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            <li><a className="text-link" href="https://github.com/facebookincubator/Meta-open-sound">Meta Open Sound</a></li>
            <li><a className="text-link" href="https://github.com/sfzinstruments/karoryfer.swirly-drums">Karoryfer Swirly Drums</a></li>
            <li><a className="text-link" href="https://github.com/sfzinstruments/virtuosity_drums">Virtuosity Drums</a></li>
            <li><a className="text-link" href="https://github.com/sgossner/VSCO-2-CE">Versilian Studios VSCO 2 Community Edition</a></li>
          </ul>
        </section>

        <section className="mt-16" aria-labelledby="playlist-title">
          <h2 id="playlist-title" className="text-2xl font-extrabold tracking-tight">
            Purrple Cat in LofiRain 1.9
          </h2>
          <p className="mt-3 max-w-2xl text-ink/70">
            These {tracks.length} tracks appeared in the Purrple Cat playlist.
            Each credit includes the artist, license and original source.
          </p>
          <CreditList credits={tracks} />
        </section>

        <section className="mt-16" aria-labelledby="retired-title">
          <h2
            id="retired-title"
            className="text-2xl font-extrabold tracking-tight"
          >
            Earlier playlists
          </h2>
          <p className="mt-3 max-w-2xl text-ink/70">
            These tracks were in earlier versions of the app.
          </p>
          <CreditList credits={retiredTracks} />
        </section>

        <div className="mt-12 border-t border-ink/15 pt-8 pb-16 text-ink/70">
          <p>
            If you’re an artist or rights holder and want a recording reviewed or
            removed,{" "}
            <Link href="/takedown" className="text-link">
              request a takedown
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}

function CreditList({ credits }: { credits: readonly MusicCredit[] }) {
  return (
    <div className="mt-8 grid gap-3 sm:grid-cols-2">
      {credits.map(([title, artist, license, source]) => (
        <article key={source} className="credit-card">
          <h3 className="text-lg font-extrabold tracking-tight">{title}</h3>
          <p className="mt-1 font-semibold text-ink/75">{artist}</p>
          <p className="mt-3 text-sm leading-6 text-ink/60">{license}</p>
          <a
            href={source}
            rel="noreferrer"
            target="_blank"
            className="text-link mt-4 inline-block text-sm"
          >
            Original source
          </a>
        </article>
      ))}
    </div>
  );
}
