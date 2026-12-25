import type { Metadata } from "next";
import Image from "next/image";
import { LegalHomeLink } from "../legal";

export const metadata: Metadata = {
  title: "Mac Preview",
  description: "Five cloud musicians compose endless lo-fi music on your Mac. Download the LofiRain 2.0 menu bar preview.",
  robots: { index: false, follow: false, noarchive: true },
};

export default function MacDownloadPage() {
  return (
    <main className="legal-shell">
      <div className="mx-auto w-full max-w-3xl px-6 py-8 sm:px-8">
        <LegalHomeLink />
        <section className="mx-auto flex max-w-xl flex-col items-center py-12 text-center sm:py-16">
          <div className="flex w-full items-center justify-center gap-1 sm:gap-3">
            {["Kumo", "Momo", "Mallow", "Pip", "Neo"].map((name) => (
              <Image
                key={name}
                src={`/mac-2.0/${name.toLowerCase()}.png`}
                alt={name}
                width={144}
                height={144}
                sizes={name === "Mallow" ? "144px" : "95px"}
                className={name === "Mallow" ? "h-auto w-[25%]" : "h-auto w-[16%]"}
                loading="eager"
              />
            ))}
          </div>
          <p className="mt-6 text-sm font-bold uppercase tracking-widest text-ink/60">
            Mac preview
          </p>
          <h1 className="section-title mt-4">Five clouds. Endless lo-fi.</h1>
          <p className="lede mt-6">
            Click a cloud in your menu bar and it starts composing music
            on your Mac. Each musician has a different sound, from Kumo’s
            lo-fi jazz to Neo’s late-night beats.
          </p>
          <p className="mt-4 text-base text-ink/70">
            Set the tempo, mix in rain or pink noise, and watch the artwork
            move to the beat. Start a focus timer or listen for as long as
            you like.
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
            Premium required · Apple silicon · macOS 14 or later · Version 2.0 (10)
          </p>
          <div className="mt-10 w-full rounded-2xl border border-ink/10 bg-white/70 p-6 text-left sm:p-8">
            <h2 className="text-lg font-bold">Make yourself at home.</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base text-ink/75">
              <li>Open the downloaded ZIP.</li>
              <li>Move lofirain to your Applications folder, then open it.</li>
              <li>Choose Sign in with Apple.</li>
              <li>Choose an activity and click a cloud to start listening.</li>
              <li>Drag the tempo slider to set that cloud’s pace. Click another cloud to change the music and keep your timer running.</li>
            </ol>
            <p className="mt-5 text-sm text-ink/75">
              An active Premium subscription is required. Use the same Apple
              Account you use for LofiRain. The updated iPhone app is needed
              to link an existing Premium subscription for Mac.
            </p>
            <p className="mt-6 border-t border-ink/10 pt-5 text-sm text-ink/65">
              This preview is signed for development and hasn’t been notarized
              by Apple. macOS may prevent it from opening.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
