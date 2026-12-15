import Link from "next/link";
import { FinalCta } from "@/components/marketing/cta";
import {
  ALTERNATIVES,
  ALTERNATIVES_CHECKED,
  ALTERNATIVES_DESCRIPTION,
  ALTERNATIVES_PATH,
  ALTERNATIVES_TITLE,
  PICK_US_IF,
} from "@/lib/seo/alternatives";
import { BreadcrumbLd, ItemListLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: ALTERNATIVES_TITLE,
  description: ALTERNATIVES_DESCRIPTION,
  path: ALTERNATIVES_PATH,
});

const CHECKED_LABEL = new Date(ALTERNATIVES_CHECKED).toLocaleDateString(
  "en-US",
  { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" },
);

export default function AlternativesPage() {
  return (
    <>
      <BreadcrumbLd
        items={[
          { name: "Home", path: "/" },
          { name: "Alternatives", path: ALTERNATIVES_PATH },
        ]}
      />
      <ItemListLd
        name="Fantasy Football Draft Order alternatives"
        path={ALTERNATIVES_PATH}
        items={ALTERNATIVES.map(({ name, url }) => ({ name, url }))}
      />

      <section className="border-sideline/50 relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0">
          <div className="bg-signal/10 absolute top-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full blur-[120px]" />
        </div>
        <div className="relative mx-auto max-w-3xl px-4 pt-20 pb-12 text-center sm:px-6 sm:pt-28 sm:pb-16">
          <p className="text-signal font-mono text-xs font-medium tracking-wider uppercase">
            Alternatives
          </p>
          <h1 className="font-display text-chalk mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Fantasy Football Draft Order{" "}
            <span className="text-signal">alternatives.</span>
          </h1>
          <p className="text-hashmark mx-auto mt-5 max-w-2xl text-lg leading-relaxed">
            The best alternative depends on what your league wants from the draw.
            Pick RotoTrade or Best Ball Maniacs for a free weighted lottery,
            Fantasy Draft Rumble or 100 Yard Rush for a show, and LeagueLogs or
            FantasyPros for a quick shuffle. Pick this site when the point is a
            draw nobody can re-roll.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="font-display text-chalk text-2xl font-bold tracking-tight sm:text-3xl">
          Pick Fantasy Football Draft Order if...
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {PICK_US_IF.map((line) => (
            <li
              key={line}
              className="border-sideline/50 bg-sideline/20 text-chalk/80 rounded-2xl border p-5 text-sm leading-relaxed"
            >
              {line}
            </li>
          ))}
        </ul>
        <p className="text-hashmark mt-5 text-sm leading-relaxed">
          Skip it if you need weighted odds. Every team gets the same chance at
          every slot here, so a keeper or dynasty league that rewards last
          place is better served by one of the lottery tools below. More on{" "}
          <Link
            href="/why-fair"
            className="text-signal font-semibold underline underline-offset-4"
          >
            how the draw stays fair
          </Link>
          .
        </p>

        <h2 className="font-display text-chalk mt-16 text-2xl font-bold tracking-tight sm:text-3xl">
          {ALTERNATIVES.length} other draft order tools
        </h2>
        <p className="text-hashmark mt-3 max-w-2xl text-sm leading-relaxed">
          In alphabetical order, not ranked. Prices and features come from each
          tool&apos;s own site, checked on {CHECKED_LABEL}.
        </p>
        <div className="border-sideline/50 mt-6 overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-sideline/40 text-hashmark font-mono text-xs tracking-wider uppercase">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  Alternative
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Price
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Pick it if
                </th>
              </tr>
            </thead>
            <tbody>
              {ALTERNATIVES.map((a) => (
                <tr key={a.name} className="border-sideline/50 border-t align-top">
                  <th scope="row" className="px-4 py-4 font-semibold">
                    <a
                      href={a.url}
                      target="_blank"
                      rel="nofollow noopener"
                      className="text-chalk hover:text-signal underline underline-offset-4 transition-colors"
                    >
                      {a.name}
                    </a>
                  </th>
                  <td className="text-hashmark px-4 py-4">{a.price}</td>
                  <td className="text-chalk/80 px-4 py-4 leading-relaxed">
                    {a.pickIf}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
