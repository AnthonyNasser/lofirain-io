import Link from "next/link";
import HomeNav from "./components/HomeNav";
import Musicians from "./components/Musicians";
import Phone from "./components/Phone";
import { AppStoreButton } from "./appStore";

const features = [
  {
    screen: "mixer",
    title: "Bring in the rain.",
    copy: "Preview rain, a passing train or a crackling fire with your musician. With Premium, layer two sounds and adjust the balance as you listen.",
  },
  {
    screen: "timer",
    title: "Protect your focus.",
    copy: "Set a timer with breaks or leave it off. Give LofiRain Screen Time access to block other apps until you pause or end your session.",
  },
  {
    screen: "history",
    title: "See your month.",
    copy: "Switch between a week and a month, filter by activity or tap a day to see when you listened and how long you stayed.",
  },
] as const;

export default function Home() {
  return (
    <main className="home">
      <header className="hero">
        <HomeNav />
        <div className="split hero-split">
          <div className="hero-inner">
            <p className="eyebrow">LofiRain 2.0 preview</p>
            <h1 className="display">Endless lo-fi<br /><em>for deep focus.</em></h1>
            <p className="lede">
              Pick a cloud, add a little rain and hold to play. Your musician
              composes on your iPhone, one bar at a time, for as long as you listen.
            </p>
            <div className="hero-actions">
              <AppStoreButton />
              <a href="#musicians" className="explore">
                Meet the musicians <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <figure>
            <Phone screen="mallow" hero />
            <figcaption>Mallow · Study desk is a Premium scene</figcaption>
          </figure>
        </div>
      </header>

      <Musicians />

      <section id="features" aria-labelledby="features-title">
        <div className="features-inner">
          <h2 id="features-title" className="section-title">Set the pace.</h2>
          <p className="lede">
            Focus builds a steady beat. Unwind lets chords linger.
            Meditate leaves more space between notes. Move brings the drums in early.
          </p>
          <div className="feature-grid">
            {features.map(({ screen, title, copy }) => (
              <article key={screen}>
                <Phone screen={screen} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="premium" className="progress" aria-labelledby="premium-title">
        <div className="progress-inner">
          <div>
            <h2 id="premium-title" className="section-title">Start with<br /><em>Mallow &amp; Kumo.</em></h2>
            <p className="lede">
              Listen to endless lo-fi hip-hop and jazz for free on iPhone.
              Timers, app blocking, listening history and all five visualizers
              are included. You can start as a guest.
            </p>
            <AppStoreButton />
          </div>
          <div className="progress-grid">
            <h3 className="eyebrow">With Premium</h3>
            <div>
              <h3>Three more musicians</h3>
              <p>Switch to Momo’s koto, Pip’s bossa nova or Neo’s lo-fi techno.</p>
            </div>
            <div>
              <h3>A bigger soundscape</h3>
              <p>Mix two sounds, try different colors of noise or blend brainwaves with ocean waves.</p>
            </div>
            <div>
              <h3>Illustrated scenes</h3>
              <p>Trade a solid color for a rainy desk, a mountain lake or a sunset over Avalon Harbor.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <p>© 2026 LofiRain LLC</p>
          <nav aria-label="Footer">
            <Link href="/music-credits" prefetch={false}>Music credits</Link>
            <Link href="/privacy" prefetch={false}>Privacy</Link>
            <Link href="/terms" prefetch={false}>Terms</Link>
            <Link href="/takedown" prefetch={false}>Contact</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
