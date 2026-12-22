import type { Metadata } from "next";
import Image from "next/image";
import { LegalHomeLink } from "../legal";

export const metadata: Metadata = {
  title: "Mac Preview",
  description: "Download the LofiRain menu bar app for Mac.",
  robots: { index: false, follow: false, noarchive: true },
};

export default function MacDownloadPage() {
  return (
    <main className="legal-shell">
      <div className="mx-auto w-full max-w-3xl px-6 py-8 sm:px-8">
        <LegalHomeLink />
        <section className="mx-auto flex max-w-xl flex-col items-center py-12 text-center sm:py-16">
          <Image
            src="/ios-1.9/mallow.webp"
            alt="Mallow, your cloud companion"
            width={180}
            height={180}
            loading="eager"
          />
          <p className="mt-6 text-sm font-bold uppercase tracking-widest text-ink/60">
            Mac preview
          </p>
          <h1 className="section-title mt-4">A little focus, on your Mac.</h1>
          <p className="lede mt-6">
            Pick a session in your menu bar. One click starts the timer,
            brings in your companion, and plays your music.
          </p>
          <p className="mt-4 text-base text-ink/70">
            Try Morning Focus, Inbox Sprint, or Night Reading. In My Session,
            choose your companion, set your breaks, and mix two background
            sounds.
          </p>
          <a
            href="/downloads/mac/lofirain-mac.zip"
            download="lofirain-mac.zip"
            className="app-store-button mt-8 font-bold"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4" />
            </svg>
            Download for Mac
          </a>
          <p className="mt-4 text-sm text-ink/65">
            Premium required · Apple silicon · macOS 14 or later · Version 1.9
          </p>
          <div className="mt-10 w-full rounded-2xl border border-ink/10 bg-white/70 p-6 text-left sm:p-8">
            <h2 className="text-lg font-bold">Make yourself at home.</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base text-ink/75">
              <li>Open the downloaded ZIP.</li>
              <li>Move lofirain to your Applications folder, then open it.</li>
              <li>Choose Sign in with Apple.</li>
              <li>Click a session card to start. The first suggestion changes with the time of day.</li>
              <li>To pin a default or customize a card, open Settings → Sessions.</li>
            </ol>
            <p className="mt-5 text-sm text-ink/75">
              An active Premium subscription is required. Use the same Apple
              Account you use for LofiRain. The updated iPhone app is needed
              to link an existing Premium subscription for Mac.
            </p>
            <p className="mt-6 border-t border-ink/10 pt-5 text-sm text-ink/65">
              This early preview is not notarized. If macOS blocks it, open System
              Settings → Privacy &amp; Security and choose Open Anyway.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
