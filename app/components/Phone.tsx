import Image from "next/image";

const screens = {
  mallow: "Mallow plays lo-fi hip-hop at a rainy study desk. Focus is selected with a 25-minute timer and a five-minute break.",
  kumo: "Kumo plays piano over a mountain lake during a lo-fi jazz focus session.",
  momo: "Momo plays koto above Avalon Harbor during a 15-minute Unwind session.",
  pip: "Pip plays bossa nova on guitar by the sea with Unwind selected.",
  neo: "Neo plays lo-fi techno against a curtain of falling green letters.",
  mixer: "Soundscape preview with rain and wind, a balance slider and a separate setting for breaks.",
  timer: "Focus timer with a 25-minute session, five-minute break, optional priming and app blocking.",
  history: "Listening history with daily minutes, active days and the best day of the month.",
};

export type Screen = keyof typeof screens;

export default function Phone({ screen, hero = false }: { screen: Screen; hero?: boolean }) {
  return (
    <div className="phone">
      <Image
        src={`/ios-2.0/${screen}.webp`}
        alt={screens[screen]}
        width={880}
        height={1912}
        sizes="(max-width: 540px) 64vw, 300px"
        loading={hero ? "eager" : "lazy"}
        fetchPriority={hero ? "high" : "auto"}
      />
    </div>
  );
}
