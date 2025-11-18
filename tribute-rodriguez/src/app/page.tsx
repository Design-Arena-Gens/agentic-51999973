import Image from "next/image";
import Link from "next/link";

const timeline = [
  {
    year: "1970",
    title: "Cold Fact surfaces",
    details:
      "A Detroit singer-songwriter releases two albums to little local attention, yet their lyrics drift overseas.",
    location: "Detroit, USA",
  },
  {
    year: "1975",
    title: "Bootleg trails",
    details:
      "Vinyl pressings travel covertly through South Africa; the anthems of protest find their secret voice.",
    location: "Cape Town, South Africa",
  },
  {
    year: "1981",
    title: "Mythmaking years",
    details:
      "Rumors claim Rodríguez died on stage. The only proof? Whispered rumors and photocopied liner notes.",
    location: "Johannesburg, South Africa",
  },
  {
    year: "1994",
    title: "Digital breadcrumbs",
    details:
      "Web sleuths rally on message boards, forming a global hunt to prove their folk hero survived.",
    location: "Early Internet forums",
  },
  {
    year: "1997",
    title: "The knock on the door",
    details:
      "A phone rings in Detroit. Rodríguez is alive. A myth dissolves, revealing a humble neighbor.",
    location: "Dearborn, USA",
  },
  {
    year: "2012",
    title: "Searching for Sugar Man",
    details:
      "The search itself becomes a legend, earning an Oscar and bringing the world to Rodríguez’s stoop.",
    location: "Worldwide",
  },
];

const dispatches = [
  {
    source: "Cape Argus, 1997 (fan letter)",
    excerpt:
      "“If you are out there, know that your songs were the soundtrack to our resistance. We never stopped listening.”",
  },
  {
    source: "Early Web Bulletin",
    excerpt:
      "“Seeking any leads on the poet known as Sixto Rodríguez. Please send sighting reports, ticket stubs, memories.”",
  },
  {
    source: "Concertgoer, 1998",
    excerpt:
      "“He walked on stage shy, almost apologetic, and then the whole arena finished his lyrics for him.”",
  },
];

const artefacts = [
  {
    label: "Cassette dub",
    description: "Hand-copied tape with sun-faded handwriting, traded in parking lots after curfew.",
  },
  {
    label: "Photostat lyric sheet",
    description: "Lyrics reproduced so many times that the ink bled, a map for dreamers in 12pt Courier.",
  },
  {
    label: "Radio request log",
    description: "Illicit spins marked with code names, a pirate signal keeping hope alive.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen pb-24">
      <main className="relative mx-auto flex max-w-6xl flex-col gap-20 px-5 pb-24 pt-14 md:px-10 lg:gap-24 lg:pb-32 lg:pt-20">
        <section className="paper-panel relative overflow-hidden rounded-3xl px-8 py-12 shadow-2xl md:px-12 md:py-16">
          <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#d45633]/70 via-[#f3d7a7] to-[#d45633]/70" />
          <div className="absolute -left-24 top-24 hidden h-72 w-72 rounded-full bg-[#d45633]/10 blur-3xl md:block" />
          <div className="relative grid gap-12 md:grid-cols-[1.4fr,1fr] md:items-center">
            <div className="space-y-7">
              <span className="headline text-xs tracking-[0.35em] text-[var(--color-muted)]">
                Community notice • Case File 5199
              </span>
              <div className="ink-border relative rounded-3xl bg-white/70 p-8 shadow-lg">
                <p className="typewriter text-sm uppercase tracking-[0.3em] text-[#9a7b5c]">
                  Help us find the poet
                </p>
                <h1 className="mt-4 text-4xl font-semibold leading-tight text-[var(--color-accent)] sm:text-5xl">
                  Searching for the musician called <span className="text-[var(--color-highlight)]">Rodríguez</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
                  Before the world knew his name, strangers traded rumors and reel-to-reel cassettes, clinging to
                  songs that sounded like prophecy. This page retraces the clues, the flyers, and the milk carton plea
                  that sparked a global search.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-black/10 bg-white/60 p-6 shadow-sm">
                  <p className="typewriter text-xs uppercase tracking-[0.3em] text-[#9a7b5c]">
                    Last seen performing
                  </p>
                  <p className="mt-3 text-2xl font-semibold text-[var(--color-accent)]">Mid-1970s</p>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">
                    Rumored disappearance mid-song etched into urban folklore.
                  </p>
                </div>
                <div className="rounded-2xl border border-black/10 bg-white/60 p-6 shadow-sm">
                  <p className="typewriter text-xs uppercase tracking-[0.3em] text-[#9a7b5c]">
                    Known for
                  </p>
                  <p className="mt-3 text-2xl font-semibold text-[var(--color-accent)]">Cold Fact &amp; Coming from Reality</p>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">
                    Lyrics photocopied, hand-delivered, recited like secret psalms.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-6 md:items-end">
              <div className="relative rounded-3xl border border-black/10 bg-white/80 p-8 shadow-xl">
                <div className="absolute -left-5 top-6 rotate-[-6deg] rounded px-3 py-1 text-xs uppercase tracking-[0.2em] text-white shadow-md"
                  style={{ background: "#d45633" }}
                >
                  Have you seen him?
                </div>
                <Image
                  src="/milk-carton.svg"
                  alt="Milk carton featuring Rodríguez"
                  className="milk-carton mx-auto h-auto w-60"
                  width={320}
                  height={480}
                  priority
                />
                <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
                  The iconic milk carton that circulates through message boards, blending analog hope with digital reach.
                </p>
              </div>
              <Link
                href="#dispatches"
                className="typewriter inline-flex items-center gap-3 rounded-full border border-[var(--color-highlight)]/60 bg-white/70 px-7 py-3 text-xs uppercase tracking-[0.35em] text-[var(--color-highlight)] shadow-md transition hover:-translate-y-0.5 hover:bg-white"
              >
                View search dispatches
                <span aria-hidden>↓</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="paper-panel rounded-3xl px-8 py-12 shadow-lg md:px-12 md:py-16">
          <header className="mb-10 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="typewriter text-xs uppercase tracking-[0.35em] text-[#9a7b5c]">Timeline of clues</p>
              <h2 className="mt-2 text-3xl font-semibold text-[var(--color-accent)] sm:text-4xl">
                From whispered rumors to a knock at the door
              </h2>
            </div>
            <span className="rounded-full border border-black/10 bg-white/60 px-5 py-2 text-sm text-[var(--color-muted)]">
              Evidence dossier • 1970 — 2012
            </span>
          </header>
          <div className="grid gap-6 lg:grid-cols-3">
            {timeline.map((entry) => (
              <article
                key={entry.year + entry.title}
                className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-white/70 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  <p className="typewriter text-xs uppercase tracking-[0.35em] text-[#9a7b5c]">
                    {entry.year}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-[var(--color-accent)]">
                    {entry.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                    {entry.details}
                  </p>
                </div>
                <p className="mt-6 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-highlight)]">
                  {entry.location}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="dispatches"
          className="relative overflow-hidden rounded-3xl border border-black/10 bg-[#1c1a17] px-8 py-12 text-[#f8f5ec] shadow-2xl md:px-12 md:py-16"
        >
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#d45633]/20 blur-3xl" />
          <div className="relative">
            <header className="mb-12">
              <p className="typewriter text-xs uppercase tracking-[0.4em] text-[#f3cfb6]">
                Dispatches from the search
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                Voices carried across continents
              </h2>
              <p className="mt-4 max-w-2xl text-base text-[#d8c4a6]">
                Each snippet was a clue: a letter pinned to a community board, a late-night radio dedication, a fax
                promising that the myth was still breathing. Here are fragments that rallied listeners around a ghost.
              </p>
            </header>
            <div className="grid gap-8 md:grid-cols-3">
              {dispatches.map((item) => (
                <figure
                  key={item.source}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-md transition hover:-translate-y-1 hover:shadow-2xl"
                >
                  <blockquote className="text-base leading-relaxed text-[#fdf6ed]">
                    {item.excerpt}
                  </blockquote>
                  <figcaption className="mt-6 text-xs uppercase tracking-[0.3em] text-[#f3cfb6]">
                    {item.source}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="paper-panel rounded-3xl px-8 py-12 shadow-xl md:px-12 md:py-16">
          <header className="mb-10 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="typewriter text-xs uppercase tracking-[0.35em] text-[#9a7b5c]">Evidence locker</p>
              <h2 className="mt-2 text-3xl font-semibold text-[var(--color-accent)] sm:text-4xl">
                Artefacts that kept the signal alive
              </h2>
            </div>
            <span className="rounded-full border border-black/10 bg-white/60 px-5 py-2 text-sm text-[var(--color-muted)]">
              Archived materials • Handle with care
            </span>
          </header>
          <div className="grid gap-8 md:grid-cols-3">
            {artefacts.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-black/10 bg-white/70 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <h3 className="typewriter text-sm uppercase tracking-[0.3em] text-[var(--color-highlight)]">
                  {item.label}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-5 rounded-3xl border border-dashed border-black/15 bg-white/60 p-8 text-sm text-[var(--color-muted)] md:flex-row md:items-center md:justify-between">
            <p className="max-w-2xl">
              Digitize your memorabilia. Scan ticket stubs, transcribe interviews, and share memories with the global
              archive to keep the story resonating for the next generation of listeners.
            </p>
            <Link
              href="https://www.rodriguez-music.com/"
              target="_blank"
              rel="noreferrer"
              className="typewriter inline-flex items-center gap-2 rounded-full border border-[var(--color-highlight)]/50 bg-white px-6 py-3 text-xs uppercase tracking-[0.35em] text-[var(--color-highlight)] shadow transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Submit a clue
              <span aria-hidden>↗</span>
            </Link>
          </div>
        </section>

        <section className="paper-panel relative overflow-hidden rounded-3xl px-8 py-12 shadow-xl md:px-12 md:py-16">
          <div className="absolute -left-24 top-16 h-52 w-52 rounded-full bg-[#d45633]/15 blur-3xl" />
          <header className="relative mb-10">
            <p className="typewriter text-xs uppercase tracking-[0.35em] text-[#9a7b5c]">Community map</p>
            <h2 className="mt-2 text-3xl font-semibold text-[var(--color-accent)] sm:text-4xl">
              The resonance of Rodríguez across the globe
            </h2>
            <p className="mt-4 max-w-3xl text-sm text-[var(--color-muted)] md:text-base">
              Fans built their own networks to keep the riffs alive—swapping bootlegs, faxing setlists, scanning radio
              frequencies. The search was never local; it was a constellation of believers.
            </p>
          </header>
          <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white/70">
            <div className="grid gap-px bg-black/5 md:grid-cols-3">
              <div className="flex flex-col gap-2 p-8">
                <h3 className="typewriter text-sm uppercase tracking-[0.3em] text-[var(--color-highlight)]">
                  Cape Town Hi-Fi Club
                </h3>
                <p className="text-sm text-[var(--color-muted)]">
                  Thursday nights, under curfew. Rodríguez played over the crackle of vinyl and hope.
                </p>
              </div>
              <div className="flex flex-col gap-2 p-8">
                <h3 className="typewriter text-sm uppercase tracking-[0.3em] text-[var(--color-highlight)]">
                  Melbourne Letter-Writers
                </h3>
                <p className="text-sm text-[var(--color-muted)]">
                  Handmade zines sent across the world, urging anyone with a lead to write back.
                </p>
              </div>
              <div className="flex flex-col gap-2 p-8">
                <h3 className="typewriter text-sm uppercase tracking-[0.3em] text-[var(--color-highlight)]">
                  Detroit Neighbors
                </h3>
                <p className="text-sm text-[var(--color-muted)]">
                  They knew him as Sixto, the mason who sang while renovating homes on the west side.
                </p>
              </div>
              <div className="flex flex-col gap-2 p-8">
                <h3 className="typewriter text-sm uppercase tracking-[0.3em] text-[var(--color-highlight)]">
                  Internet Sleuths (1994)
                </h3>
                <p className="text-sm text-[var(--color-muted)]">
                  Message boards stitched together a hunt that no record label could orchestrate.
                </p>
              </div>
              <div className="flex flex-col gap-2 p-8">
                <h3 className="typewriter text-sm uppercase tracking-[0.3em] text-[var(--color-highlight)]">
                  Johannesburg Broadcasters
                </h3>
                <p className="text-sm text-[var(--color-muted)]">
                  Pirate frequencies looping “Sugar Man” between news bulletins; word carried on air.
                </p>
              </div>
              <div className="flex flex-col gap-2 p-8">
                <h3 className="typewriter text-sm uppercase tracking-[0.3em] text-[var(--color-highlight)]">
                  Global Archive (Today)
                </h3>
                <p className="text-sm text-[var(--color-muted)]">
                  A shared repository of footage, interviews, and memories sustaining the artistry of Rodríguez.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-black/10 bg-[#1c1a17] px-8 py-12 text-[#f8f5ec] shadow-2xl md:px-12 md:py-16">
          <div className="grid gap-10 md:grid-cols-[1.15fr,1fr] md:items-center">
            <div>
              <p className="typewriter text-xs uppercase tracking-[0.4em] text-[#f3cfb6]">
                Keep the search alive
              </p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Share your fragment of the myth
              </h2>
              <p className="mt-5 max-w-xl text-base text-[#d8c4a6]">
                The search began with a flyer taped to a lamppost and a milk carton carried from diner to diner. Today,
                it thrives when we retell the story, spin the records, and honor the quiet perseverance of a musician
                whose songs outlived the silence around him.
              </p>
              <div className="mt-8 flex flex-wrap gap-4 text-xs uppercase tracking-[0.3em] text-[#f3cfb6]">
                <span className="rounded-full border border-white/20 px-4 py-2">Listen deeply</span>
                <span className="rounded-full border border-white/20 px-4 py-2">Tell someone new</span>
                <span className="rounded-full border border-white/20 px-4 py-2">Support working musicians</span>
              </div>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/5 p-8 shadow-lg backdrop-blur">
              <h3 className="typewriter text-sm uppercase tracking-[0.3em] text-[#f3cfb6]">
                Ministry of Sound & Memory
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#fdf6ed]">
                Record your Rodríguez recollection. We are collecting short voice notes, Polaroids, and handwritten
                reflections that capture the moment his music found you.
              </p>
              <Link
                href="mailto:echoes@rodriguez-archive.org"
                className="typewriter mt-6 inline-flex items-center gap-3 rounded-full border border-[#f3cfb6]/60 bg-[#f3cfb6]/10 px-6 py-3 text-xs uppercase tracking-[0.35em] text-[#fdf6ed] transition hover:-translate-y-0.5 hover:bg-[#f3cfb6]/20"
              >
                Send your note
                <span aria-hidden>↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
