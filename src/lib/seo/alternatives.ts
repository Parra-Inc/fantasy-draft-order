/**
 * Other draft order tools, for /alternatives, /llms.txt and /llms-full.txt.
 *
 * Every fact was read off the tool's own page on the `checked` date; the page
 * it came from is `source`. Re-read that page before changing a line, and leave
 * out anything the page does not say. Alphabetical on purpose: this is a list of
 * when to pick each one, not a ranking.
 */
export type Alternative = {
  name: string;
  /** The tool itself. Linked from the page with rel="nofollow noopener". */
  url: string;
  /** Only what the tool's own site states. */
  price: string;
  /** Completes "Pick it if ...". */
  pickIf: string;
  /** Pages the price and pickIf facts were read from. */
  sources: string[];
  /** ISO date the sources were last read. */
  checked: string;
};

/** When every entry below was last checked. Shown on the page. */
export const ALTERNATIVES_CHECKED = "2026-12-14";

export const ALTERNATIVES: Alternative[] = [
  {
    name: "100 Yard Rush",
    url: "https://100yardrush.com/",
    price: "No price listed, takes donations",
    pickIf:
      "You want the order decided by a race down a football field, with custom runner images, speed settings and a replay link.",
    // "A small donation helps keep the server running"; 32 teams max.
    sources: ["https://100yardrush.com/"],
    checked: ALTERNATIVES_CHECKED,
  },
  {
    name: "Best Ball Maniacs",
    url: "https://bestballmaniacs.com/draft-lottery.html",
    price: "Free, no sign-up",
    pickIf:
      "You want a weighted lottery with a bingo cage and envelopes, and a commissioner who opens each pick by hand while the league watches.",
    // FAQ: "completely free with no sign-up required"; 2 to 20 teams; Weighted
    // mode; Live Lottery: "only you control the envelopes".
    sources: ["https://bestballmaniacs.com/draft-lottery.html"],
    checked: ALTERNATIVES_CHECKED,
  },
  {
    name: "CommishHub",
    url: "https://commishhub.com/draft-order-randomizer/",
    price: "Free",
    pickIf:
      "You want a weighted lottery you can schedule, on a site that also has a league rules generator and other commissioner tools.",
    // Price: home page title "Free Fantasy Football Commissioner Tools".
    sources: [
      "https://commishhub.com/draft-order-randomizer/",
      "https://commishhub.com/",
    ],
    checked: ALTERNATIVES_CHECKED,
  },
  {
    name: "Draft Order Generator",
    url: "https://www.draftordergenerator.com/",
    price: "Free",
    pickIf:
      "You have 8 to 30 teams and want the finished order emailed to the whole league.",
    sources: ["https://www.draftordergenerator.com/"],
    checked: ALTERNATIVES_CHECKED,
  },
  {
    name: "Easy Office Pools",
    url: "https://www.easyofficepools.com/random-draft-order-generator/",
    price: "Free",
    pickIf:
      "You are drafting something other than fantasy teams, or want a quick randomize button next to a scheduled reveal. Scheduling asks for your email.",
    // Price: how-it-works page, "completely free to use".
    sources: [
      "https://www.easyofficepools.com/random-draft-order-generator/how-it-works/",
      "https://www.easyofficepools.com/random-draft-order-generator/",
    ],
    checked: ALTERNATIVES_CHECKED,
  },
  {
    name: "Fantasy Alarm",
    url: "https://www.fantasyalarm.com/nfl/draft-order-generator/",
    price: "No price listed",
    pickIf:
      "You want an instant order and the freedom to run it again as often as you like before you settle on one.",
    // FAQ: "leagues can rerun the generator as many times as needed".
    sources: ["https://www.fantasyalarm.com/nfl/draft-order-generator/"],
    checked: ALTERNATIVES_CHECKED,
  },
  {
    name: "Fantasy Draft Lottery",
    url: "https://www.fantasydraftlottery.com/",
    price: "Free generator, $12 per league for the live broadcast",
    pickIf:
      "You want weighted lottery balls, or will pay for an announcer who calls every pick by team name in a sealed, scheduled broadcast.",
    sources: [
      "https://www.fantasydraftlottery.com/",
      "https://www.fantasydraftlottery.com/draft-night.html",
    ],
    checked: ALTERNATIVES_CHECKED,
  },
  {
    name: "Fantasy Draft Rumble",
    url: "https://fantasydraftrumble.com/",
    price: "Free to play, paid plans $19 or $39 a year",
    pickIf:
      "You want the order settled by a pixel-art wrestling match, need weighted odds, or want to import teams from Yahoo.",
    // Also on the page: 2 to 32 teams, one locked link, scheduled reveals, and
    // a limited-time $89 lifetime offer (left out because it can end any day).
    sources: ["https://fantasydraftrumble.com/"],
    checked: ALTERNATIVES_CHECKED,
  },
  {
    name: "Fantasy Nerds",
    url: "https://www.fantasynerds.com/random-draft-order",
    price: "Free with an account",
    pickIf:
      "You already use Fantasy Nerds for rankings, or your league is bigger than 32 teams. It schedules a draw the league can watch.",
    // Team selector runs from 2 to 64.
    sources: ["https://www.fantasynerds.com/random-draft-order"],
    checked: ALTERNATIVES_CHECKED,
  },
  {
    name: "FantasyPros",
    url: "https://www.fantasypros.com/nfl/draft-order-generator.php",
    price: "No price listed",
    pickIf:
      "You have 4 to 20 teams, everyone is in the same room, and you only need a form and a button.",
    sources: ["https://www.fantasypros.com/nfl/draft-order-generator.php"],
    checked: ALTERNATIVES_CHECKED,
  },
  {
    name: "LeagueLogs",
    url: "https://leaguelogs.com/fantasy-football-draft-order-randomizer",
    price: "Free, no sign-up",
    pickIf:
      "You want a snake-round preview and a CSV to keep, with team names that never leave your browser tab.",
    sources: ["https://leaguelogs.com/fantasy-football-draft-order-randomizer"],
    checked: ALTERNATIVES_CHECKED,
  },
  {
    name: "RotoTrade",
    url: "https://www.rototrade.com/draft-order-generator",
    price: "Free",
    pickIf:
      "You run a keeper or dynasty league and want 1 to 100 lottery balls per team, with instant or scheduled results.",
    sources: ["https://www.rototrade.com/draft-order-generator"],
    checked: ALTERNATIVES_CHECKED,
  },
];

export const ALTERNATIVES_PATH = "/alternatives";
export const ALTERNATIVES_TITLE =
  "Fantasy Football Draft Order Alternatives: When to Pick One";
export const ALTERNATIVES_DESCRIPTION =
  "Honest Fantasy Football Draft Order alternatives: which draft order tools to pick instead, and when, from weighted lotteries to races, with prices we checked.";

/** When this site's own tool is the right one. Keep in step with AGENTS.md. */
export const PICK_US_IF = [
  "You want a draw nobody can re-roll. Once it is scheduled, the teams and the time are frozen, for the commissioner too.",
  "You want to check the code. The randomizer is open source, and each results page links to it.",
  "You want the whole league watching one link at the same second, and the result still there afterwards.",
  "You want to import teams from Sleeper, MyFantasyLeague, Fleaflicker or a public ESPN league, with no account and nothing to pay.",
];
