import Image from "next/image";
import Link from "next/link";
import HomeNav from "./components/HomeNav";
import { AppStoreButton } from "./appStore";

const companions = [
  { id: "mallow", name: "Mallow", music: "Warm chillhop" },
  { id: "kumo", name: "Kumo", music: "Jazz for studying" },
  { id: "momo", name: "Momo", music: "Gentle koto" },
  { id: "pip", name: "Pip", music: "Dusty soul records" },
  { id: "neo", name: "Neo", music: "Deep focus beats" },
  { id: "purrple-cat", name: "Purrple Cat", music: "Mellow lofi" },
];

const screenshots = {
  focus: "Mallow in a purple beanie above the Morning Focus timer, with 24:56 left in round one",
  sessions: "Morning Focus, My Session, Inbox Sprint, Power Walk, and Sketch Time cards with timers and play buttons",
  companions: "The six illustrated companions with Mallow selected",
  custom: "A session called Write one page with Focus energy, rain, seven minutes of priming, and a 25-minute work block",
  mixing: "Rain and Ocean playing together with the balance set toward Rain",
  break: "Purrple Cat curled up above a five-minute break timer",
};

function Phone({ screen }: { screen: keyof typeof screenshots }) {
  return (
    <Image
      src={`/ios-1.9/${screen}.webp`}
      alt={screenshots[screen]}
      width={864}
      height={1776}
      sizes="(max-width: 440px) 72vw, 312px"
      className="phone"
      loading={screen === "focus" ? "eager" : "lazy"}
    />
  );
}

export default function Home() {
  return (
    <main>
      <header className="hero">
        <HomeNav />
        <div className="split hero-split">
          <div className="hero-inner">
            <h1 className="display">
              Lofi for
              <br />
              deep focus.
            </h1>
            <p className="lede">
              Tap Morning Focus for 25 minutes of lofi, soft rain, and a little
              cloud for company.
            </p>
            <div className="hero-actions">
              <AppStoreButton />
              <a href="#session" className="explore">
                Explore sessions <span aria-hidden="true">↓</span>
              </a>
            </div>
            <ul className="cloud-row" aria-label="Meet the companions">
              {companions.map((cloud, i) => (
                <li key={cloud.id} style={{ "--i": i } as React.CSSProperties}>
                  <a href={`#${cloud.id}`}>
                    <Image
                      src={`/ios-1.9/${cloud.id}.webp`}
                      alt=""
                      width={432}
                      height={432}
                      sizes="90px"
                    />
                    <span>{cloud.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Phone screen="focus" />
        </div>
      </header>

      <section id="session" className="band" aria-labelledby="session-title">
        <div className="split">
          <Phone screen="sessions" />
          <div className="split-copy">
            <h2 id="session-title" className="section-title">One tap to start.</h2>
            <p className="band-body">
              Pick from ten sessions. Each card has its own music, background
              sound, companion, and timer. Tap one and you’re in.
            </p>
            <dl className="session-examples">
              <div><dt>Inbox Sprint</dt><dd>15 min · Urban</dd></div>
              <div><dt>First Draft</dt><dd>35 min · Nature</dd></div>
              <div><dt>Evening Study</dt><dd>50 min · Fire</dd></div>
            </dl>
            <p className="band-note">
              The first suggestion changes with the time of day. Set a default
              in Settings to keep your favorite on top.
            </p>
          </div>
        </div>
      </section>

      <section id="companions" className="band" aria-labelledby="companions-title">
        <div className="split flip">
          <Phone screen="companions" />
          <div className="split-copy">
            <h2 id="companions-title" className="section-title">Pick your companion.</h2>
            <p className="band-body">
              Each cloud has its own record collection. Start with Mallow for
              free, or meet the other five with Premium.
            </p>
            <dl className="companion-music">
              {companions.map((cloud) => (
                <div key={cloud.id} id={cloud.id}>
                  <dt>{cloud.name}</dt>
                  <dd>{cloud.music}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="custom" className="band" aria-labelledby="custom-title">
        <div className="split">
          <Phone screen="custom" />
          <div className="split-copy">
            <h2 id="custom-title" className="section-title">Make it yours.</h2>
            <p className="band-body">
              Tap the pencil on My Session and name it after a small goal,
              like “Write one page.” Pick your companion and set the pace
              with Chill, Focus, Routine, or Boost.
            </p>
            <p className="band-body">
              Choose how long to work and rest. Turn on Priming for a few
              minutes of background sound before the music starts.
            </p>
          </div>
        </div>
      </section>

      <section id="mix" className="band" aria-labelledby="mix-title">
        <div className="split flip">
          <Phone screen="mixing" />
          <div className="split-copy">
            <h2 id="mix-title" className="section-title">Blend rain and waves.</h2>
            <p className="band-body">
              Open Background sound to hear rain, a busy street, nature, or a
              crackling fire. Leave it off for music alone.
            </p>
            <p className="band-body">
              With Premium, tap Add a sound to layer ocean waves under the rain.
              Slide the balance toward the sound you want to hear more of.
            </p>
          </div>
        </div>
      </section>

      <section id="breaks" className="band" aria-labelledby="breaks-title">
        <div className="split">
          <Phone screen="break" />
          <div className="split-copy">
            <h2 id="breaks-title" className="section-title">Breaks built in.</h2>
            <p className="band-body">
              When the chime sounds, the music pauses and the rain keeps
              falling. Stretch, refill your mug, or rest your eyes. The next
              round starts on its own.
            </p>
            <p className="band-note">
              Night Reading pairs a 30-minute read with a five-minute break.
              Purrple Cat joins you with Premium.
            </p>
          </div>
        </div>
      </section>

      <section className="progress" aria-labelledby="progress-title">
        <div className="progress-inner">
          <div>
            <h2 id="progress-title" className="section-title">
              A new sky for Mallow.
            </h2>
            <p className="lede">
              As you listen, you can earn more music and illustrated
              backgrounds for Mallow. Check your listening history in Settings
              to see how your week adds up.
            </p>
            <AppStoreButton />
          </div>
          <div className="progress-grid">
            <div>
              <h3>Seven visualizers</h3>
              <p>
                Start with Pulse Ring. Listen for 30 minutes at a time to earn
                more patterns, each in your companion’s colors.
              </p>
            </div>
            <div>
              <h3>What Premium adds</h3>
              <p>
                Get all six companions, every visualizer and background, and
                the option to mix two ambient sounds.
              </p>
            </div>
            <div>
              <h3>No account needed</h3>
              <p>
                Start listening as a guest. Sign in to sync your progress
                across devices.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sources" aria-labelledby="sources-title">
        <div className="sources-inner">
          <h2 id="sources-title" className="section-title">
            Where the music comes from.
          </h2>
          <div className="sources-copy">
            <p>
              Purrple Cat’s playlist is Creative Commons lofi by the artist
              Purrple Cat. Every track is listed with its license and original
              source page. The other clouds play original music made for Lofi
              Rain.
            </p>
            <p>
              <Link
                href="/music-credits"
                prefetch={false}
                className="text-link"
              >
                See the music credits
              </Link>
            </p>
            <p>
              If you’re an artist or rights holder and want a track reviewed or
              removed, send a request and it will go to us privately.
            </p>
            <p>
              <Link href="/takedown" prefetch={false} className="text-link">
                Request a takedown
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p>© 2026 LofiRain LLC</p>
        <nav aria-label="Footer">
          <Link href="/music-credits" prefetch={false}>
            Music credits
          </Link>
          <Link href="/privacy" prefetch={false}>
            Privacy
          </Link>
          <Link href="/terms" prefetch={false}>
            Terms
          </Link>
          <Link href="/takedown" prefetch={false}>
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
