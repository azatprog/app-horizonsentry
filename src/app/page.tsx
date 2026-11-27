import {
  faq,
  hero,
  hs30kw,
  investors,
  nav,
  products,
  reasons,
  sentryId,
  site,
} from "@/site";

// Photos are pre-generated as WebP at two widths (see public/images),
// because a static export has no image optimisation server.
function Photo({
  name,
  alt,
  sizes,
  className,
  eager = false,
}: {
  name: string;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/${name}-1672.webp`}
      srcSet={`/images/${name}-960.webp 960w, /images/${name}-1672.webp 1672w`}
      sizes={sizes}
      alt={alt}
      width={1672}
      height={941}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.22em] text-signal">
      {children}
    </p>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-4 text-slate-200">
          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-signal" />
          {item}
        </li>
      ))}
    </ul>
  );
}

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const h2 = "mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl";
const label = "font-mono text-xs uppercase tracking-[0.2em] text-mist";

function mailto(subject: string) {
  return `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}`;
}

// Structured data tells search engines and AI assistants what the company
// is and gives them the FAQ answers in a machine-readable form.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      alternateName: site.alternateName,
      url: site.url,
      logo: `${site.url}/logo-navy.png`,
      description: site.description,
      knowsAbout: site.keywords,
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink-950/80 backdrop-blur">
        <div className={`${container} flex h-16 items-center justify-between`}>
          <a href="#top" className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/mark-white.png"
              alt=""
              width={388}
              height={298}
              className="h-9 w-auto"
            />
            <span className="text-lg font-medium tracking-tight text-white">
              {site.name}
            </span>
          </a>
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-mist transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-sm bg-signal px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-signal-strong"
          >
            Request a briefing
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden">
          <Photo
            name="hero-engagement"
            alt="Concept rendering of a counter-UAS laser engaging a small drone at dusk"
            sizes="100vw"
            eager
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center]"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/75 to-ink-950/10" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink-950 to-transparent" />

          <div className={`${container} pb-16 pt-32 sm:pb-24`}>
            <div className="max-w-3xl">
              <Eyebrow>{hero.eyebrow}</Eyebrow>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl">
                {hero.title}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
                {hero.body}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="rounded-sm bg-signal px-6 py-3 font-semibold text-ink-950 transition-colors hover:bg-signal-strong"
                >
                  Request a briefing
                </a>
                <a
                  href="#products"
                  className="rounded-sm border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  See the products
                </a>
              </div>
            </div>
            <div className="mt-14 border-t border-white/15 pt-6">
              <p className={label}>{hero.coreLabel}</p>
              <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-300">
                {hero.core.map((word) => (
                  <li key={word} className="flex items-center gap-3">
                    <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
                    {word}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="py-20 sm:py-28">
          <div className={container}>
            <Eyebrow>Products</Eyebrow>
            <h2 className={`${h2} max-w-2xl`}>{products.title}</h2>
            <p className="mt-5 max-w-2xl leading-7 text-mist">
              {products.body}
            </p>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {products.cards.map((card) => (
                <a
                  key={card.name}
                  href={card.href}
                  className="group overflow-hidden rounded-sm border border-line bg-ink-900 transition-colors hover:border-signal/60"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <Photo
                      name={card.image}
                      alt={card.alt}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">
                      {card.when}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">
                      {card.name}
                    </h3>
                    <p className="mt-1 text-slate-300">{card.kind}</p>
                    <p className="mt-4 leading-7 text-mist">{card.body}</p>
                  </div>
                </a>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-2 rounded-sm border border-dashed border-line p-6 sm:flex-row sm:items-baseline sm:gap-8 sm:p-8">
              <p className="shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-signal">
                {products.next.when}
              </p>
              <div>
                <h3 className="text-lg font-semibold text-white">
                  {products.next.name}
                </h3>
                <p className="mt-1 leading-7 text-mist">{products.next.body}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sentry ID */}
        <section
          id="sentry-id"
          className="border-y border-line bg-ink-900 py-20 sm:py-28"
        >
          <div
            className={`${container} grid items-center gap-12 lg:grid-cols-2`}
          >
            <div className="overflow-hidden rounded-sm border border-line">
              <Photo
                name={sentryId.image}
                alt={sentryId.alt}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <Eyebrow>{sentryId.eyebrow}</Eyebrow>
              <h2 className={h2}>{sentryId.title}</h2>
              <p className="mt-5 leading-7 text-mist">{sentryId.body}</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className={label}>{sentryId.doesLabel}</h3>
                  <Bullets items={sentryId.does} />
                </div>
                <div>
                  <h3 className={label}>{sentryId.buyersLabel}</h3>
                  <Bullets items={sentryId.buyers} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HS30kW */}
        <section id="hs30kw" className="py-20 sm:py-28">
          <div
            className={`${container} grid items-center gap-12 lg:grid-cols-2`}
          >
            <div className="lg:order-2">
              <div className="overflow-hidden rounded-sm border border-line">
                <Photo
                  name={hs30kw.image}
                  alt={hs30kw.alt}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <dl className="mt-6 grid gap-px sm:grid-cols-3 overflow-hidden rounded-sm border border-line bg-line">
                {hs30kw.facts.map((fact) => (
                  <div key={fact.label} className="bg-ink-950 p-4 sm:p-5">
                    <dt className="text-xs leading-5 text-mist">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-lg font-semibold text-white sm:text-xl">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <Eyebrow>{hs30kw.eyebrow}</Eyebrow>
              <h2 className={h2}>{hs30kw.title}</h2>
              <p className="mt-5 leading-7 text-mist">{hs30kw.body}</p>
              <ol className="mt-8 divide-y divide-line border-y border-line">
                {hs30kw.parts.map((part, index) => (
                  <li key={part.name} className="flex gap-5 py-4">
                    <span className="font-mono text-xs leading-7 text-signal">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-semibold text-white">{part.name}</h3>
                      <p className="mt-1 text-sm leading-6 text-mist">
                        {part.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Why */}
        <section
          id="why"
          className="border-y border-line bg-ink-900 py-20 sm:py-28"
        >
          <div className={container}>
            <Eyebrow>Why {site.name}</Eyebrow>
            <h2 className={`${h2} max-w-2xl`}>
              A drone defense system built for the economics of the threat
            </h2>
            <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {reasons.map((reason) => (
                <div key={reason.title} className="bg-ink-900 p-7">
                  <h3 className="text-lg font-semibold text-white">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-mist">
                    {reason.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Investors */}
        <section id="investors" className="py-20 sm:py-28">
          <div className={container}>
            <Eyebrow>Investors</Eyebrow>
            <h2 className={`${h2} max-w-3xl`}>{investors.title}</h2>
            <p className="mt-5 max-w-2xl leading-7 text-mist">
              {investors.body}
            </p>

            <dl className="mt-12 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {investors.stats.map((stat) => (
                <div key={stat.value} className="bg-ink-950 p-7">
                  <dd className="text-4xl font-semibold tracking-tight text-white">
                    {stat.value}
                  </dd>
                  <dt className="mt-3 text-sm leading-6 text-mist">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-mist">{investors.sources}</p>

            <div className="mt-14 grid gap-12 lg:grid-cols-2">
              <div>
                <h3 className={label}>{investors.milestonesLabel}</h3>
                <ol className="mt-4 divide-y divide-line border-y border-line">
                  {investors.milestones.map((item) => (
                    <li key={item.what} className="flex gap-6 py-3.5">
                      <span className="w-24 shrink-0 font-mono text-sm text-signal">
                        {item.when}
                      </span>
                      <span className="text-slate-200">{item.what}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className={label}>{investors.revenueLabel}</h3>
                <Bullets items={investors.revenue} />
                <div className="mt-10 rounded-sm border border-line bg-ink-900 p-6 sm:p-7">
                  <p className="leading-7 text-slate-200">{investors.note}</p>
                  <a
                    href={mailto("Investor enquiry")}
                    className="mt-5 inline-block rounded-sm bg-signal px-6 py-3 font-semibold text-ink-950 transition-colors hover:bg-signal-strong"
                  >
                    {investors.cta}
                  </a>
                </div>
              </div>
            </div>
            <p className="mt-10 max-w-3xl text-xs leading-5 text-mist">
              {investors.disclaimer}
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="border-y border-line bg-ink-900 py-20 sm:py-28"
        >
          <div className={`${container} grid gap-12 lg:grid-cols-[1fr_2fr]`}>
            <div>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className={h2}>Counter-UAS questions, answered</h2>
            </div>
            <dl className="divide-y divide-line border-y border-line">
              {faq.map((item) => (
                <div key={item.q} className="py-6">
                  <dt className="text-lg font-semibold text-white">{item.q}</dt>
                  <dd className="mt-3 leading-7 text-mist">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative isolate overflow-hidden">
          <Photo
            name="system-dusk"
            alt=""
            sizes="100vw"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-ink-950/80" />
          <div className={`${container} py-24 text-center sm:py-32`}>
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Talk to us about protecting your site
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-200">
              We brief government, defense and security teams on our drone
              detection and counter-UAS systems.
            </p>
            <a
              href={mailto("Briefing request")}
              className="mt-9 inline-block rounded-sm bg-signal px-7 py-3.5 font-semibold text-ink-950 transition-colors hover:bg-signal-strong"
            >
              Request a briefing
            </a>
            <p className="mt-4 text-sm text-slate-300">
              or email{" "}
              <a
                href={mailto("Briefing request")}
                className="underline underline-offset-4"
              >
                {site.contactEmail}
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-12">
        <div
          className={`${container} flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-white.png"
            alt={site.name}
            width={563}
            height={399}
            loading="lazy"
            className="h-24 w-auto"
          />
          <div className="text-sm text-mist sm:text-right">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <p className="mt-1">
              Images are concept renderings. The systems shown are in
              development.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
