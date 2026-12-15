import { LANDING_PAGES } from "@/lib/seo/landing-pages";
import { listGuides } from "@/lib/seo/guides";
import { LEAGUE_ID_GUIDES } from "@/lib/seo/league-id-guides";
import { ALTERNATIVES, ALTERNATIVES_PATH } from "@/lib/seo/alternatives";
import { GITHUB_URL, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/seo/metadata";

// Curated Markdown site map for LLM crawlers (ChatGPT, Claude, Perplexity,
// Gemini). Sourced from the same registries the sitemap and the pages
// themselves use, so it cannot drift from the real routes.
//
// Deliberately no database reads: /d/[slug] and /p/[slug] are noindex until
// their result lands, and this route must stay static (the D1 binding only
// exists inside a request). Completed draws reach crawlers via sitemap.xml.
//
// No `revalidate`: the output is assembled from static route registries and
// only changes on deploy, so there is nothing to revalidate. Setting it made
// OpenNext try to write the hourly-regenerated body into the incremental cache,
// which is the read-only static-assets cache here (see open-next.config.ts), so
// every revalidation logged "StaticAssetsIncrementalCache: Failed to set ...
// /llms.txt". Freshness at the edge still comes from the Cache-Control header
// below.

// Some of the data modules this route interpolates still carry em dashes in
// their copy, so the assembled output is scrubbed rather than trusting each
// source. A spaced em dash becomes a comma; an unspaced one becomes a hyphen.
function withoutEmDashes(text: string): string {
  return text.replace(/\s+—\s+/g, ", ").replace(/—/g, "-");
}

export async function GET() {
  const guides = listGuides();
  const lines: string[] = [];

  lines.push(`# ${SITE_NAME}`);
  lines.push("");
  lines.push(`> ${SITE_TAGLINE}`);
  lines.push("");
  lines.push(
    `${SITE_NAME} is a free, open-source, no-account website for drawing a fantasy draft order in public. A commissioner schedules a draw, shares one link, and the whole league watches the order revealed live at the announced second. Once a draft is scheduled it is immutable: there are no edit endpoints and no re-roll. The order is drawn server-side by a Fisher-Yates shuffle over Node's crypto.randomInt, and every results page links the randomizer source, pinned to the exact commit that produced the draw whenever that commit was recorded. Source code: ${GITHUB_URL}.`,
  );
  lines.push("");

  lines.push("## Key pages");
  lines.push("");
  lines.push(`- [Home](${SITE_URL}/): What the site does and why the draw is verifiable.`);
  lines.push(
    `- [Schedule a draft order](${SITE_URL}/new): Set a time, add teams or import a league, share one link.`,
  );
  lines.push(
    `- [Punishment wheel](${SITE_URL}/punishment/new): Build a last-place punishment wheel, sealed at create time and revealed publicly at the time you set.`,
  );
  lines.push(
    `- [Fantasy football punishments](${SITE_URL}/fantasy-football-punishments): A community list of last-place punishment ideas, with a fair way to draw one.`,
  );
  lines.push(
    `- [Fantasy football punishments database](${SITE_URL}/fantasy-football-punishments/database): Every punishment idea in one table, searchable and filterable by category and tag (cost, duration, remote-friendly).`,
  );
  lines.push(
    `- [Ask your commissioner](${SITE_URL}/ask-your-commissioner): How to propose a public draw in the league chat, with a message to paste.`,
  );
  lines.push(
    `- [Fantasy football Facebook groups](${SITE_URL}/fantasy-football-facebook-groups): Which groups are worth joining and what each one is for.`,
  );
  lines.push(
    `- [Alternatives](${SITE_URL}${ALTERNATIVES_PATH}): ${ALTERNATIVES.length} other draft order tools, with the price of each and when to pick it instead.`,
  );
  lines.push("");

  lines.push("## Platform and format pages");
  lines.push("");
  for (const p of LANDING_PAGES) {
    lines.push(`- [${p.breadcrumbName}](${SITE_URL}/${p.slug}): ${p.description}`);
  }
  lines.push("");

  lines.push("## League ID finders");
  lines.push("");
  lines.push(
    `- [League ID finder](${SITE_URL}/league-id): Find your league ID on Sleeper, ESPN, Yahoo, MyFantasyLeague, or Fleaflicker.`,
  );
  for (const g of LEAGUE_ID_GUIDES) {
    lines.push(`- [${g.platform}](${SITE_URL}/league-id/${g.slug}): ${g.description}`);
  }
  lines.push("");

  lines.push("## Guides");
  lines.push("");
  lines.push(`- [All guides](${SITE_URL}/guides): ${guides.length} long-form guides on running a fair draft.`);
  for (const g of guides) {
    lines.push(`- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.description}`);
  }
  lines.push("");

  lines.push("## Crawl guidance");
  lines.push("");
  lines.push(`- Full sitemap: ${SITE_URL}/sitemap.xml`);
  lines.push(`- Full page content inlined for answer engines: ${SITE_URL}/llms-full.txt`);
  lines.push("- Every page is public. There are no accounts, no paywall, and no sign-in anywhere on the site.");
  lines.push(
    `- Draft pages live at ${SITE_URL}/d/[slug] and punishment wheels at ${SITE_URL}/p/[slug]. Both are noindex until their result has been revealed, after which they are listed in sitemap.xml.`,
  );
  lines.push("- Routes under /api/ are disallowed and carry no content worth citing.");
  lines.push("");

  return new Response(withoutEmDashes(lines.join("\n")), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
