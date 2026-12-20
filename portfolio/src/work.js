const discoveryUrl =
  import.meta.env?.VITE_DISCOVERY_URL ||
  "https://adil-khb.github.io/discovery-assistant/";
const automation = [
  {
    n: "01",
    title: "invoicing, without the busywork.",
    name: "SAI Vision Services",
    tools: "Google Apps Script / Google Sheets",
    problem:
      "Managing invoices for two brands means keeping records consistent while producing the right document for each business.",
    solution:
      "A dual-brand invoicing app built around Google Sheets, with Apps Script connecting the spreadsheet workflow to branded invoice preparation.",
    outcome: "One shared workflow for two brands.",
  },
  {
    n: "02",
    title: "from project updates to published posts.",
    name: "Construction & renovation",
    tools: "Facebook API / workflow automation",
    problem:
      "Sharing construction progress competes with the day-to-day work of running projects.",
    solution:
      "Facebook API integration to automate posting construction and renovation updates.",
    outcome: "A repeatable way to share work in progress.",
  },
  {
    n: "03",
    title: "content that publishes itself.",
    name: "ventra group & lifecare goals",
    tools: "Claude API / Meta Graph API / GitHub Actions",
    problem:
      "Two Australian businesses needed fresh blog and social content running on a schedule, without someone manually writing, formatting, and posting every update.",
    solution:
      "An automated pipeline using the Claude API for on-brand content generation, brand-coloured image processing, Meta's Graph API for Facebook publishing, and GitHub Actions to push updates live on each site — running hands-off on a fixed schedule.",
    outcome:
      "A fully automated content and publishing pipeline for two brands.",
  },
];
const image = (name) => "./work/" + name + ".webp";
const legacy = Object.fromEntries(
  window.portfolioProjects.map((p) => [p.slug, p]),
);
function entry(slug, title, category, body, files = [slug]) {
  const original = legacy[slug];
  return {
    slug,
    title,
    category,
    body: body || original?.body,
    images: files.map(image),
    url: original?.externalHref,
  };
}
export const cisd = entry(
  "newsletters-cisd",
  "CISD newsletters",
  "Editorial",
  "I designed and published two electronic bulletins for the Ministry of Finance, Economic Planning & Development. I used strong section headings and a consistent page structure to help readers find their way through technical updates.",
);
export const issues = [
  {
    number: 2,
    date: "July 2021",
    url: "https://cisd.govmu.org/Documents/Newsletter/eNewsletterIssue2.pdf",
  },
  {
    number: 3,
    date: "December 2021",
    url: "https://cisd.govmu.org/Documents/Newsletter/Newsletter%20Issue%203%20-%20Dec%202021.pdf",
  },
];
export const ventra = entry(
  "ventra-fleet",
  "Ventra Group",
  "Vehicle graphics",
  "On the van, the red mark fills the side panel. On the car, it wraps around the rear corner, leaving the front door clear for the company name.",
  ["ventra-company-van-1200", "ventra-company-car-1200"],
);
const matNotes = [
  "A hanging hive anchors the left edge. Layers of amber fields lead the eye across the desk.",
  "Overlapping mountain silhouettes fade into a teal night sky scattered with shooting stars.",
  "A branch of cherry blossoms reaches into an open field of pale pink and blue.",
  "Fine vertical threads break up a charcoal ground, with muted accents along the top edge.",
  "A circular shield sits at the centre of a cream field framed by a geometric border.",
  "Tiny figures move oversized keycaps across an isometric landscape of blue and white.",
  "Pale petals at the edges leave a deep violet centre for the keyboard.",
  "A single cyan curve cuts across a charcoal field.",
  "A ribbon of water and bubbles curls around the edge of a midnight-blue surface.",
  "A white lotus and its reflection sit low against a field of clear blue.",
  "Overlapping coral shapes explore how a pattern can flow across a wide surface.",
];
export const mats = [
  "Honey",
  "Delta",
  "Fuyu",
  "Oblivion",
  "Sparta",
  "Artic",
  "First Love",
  "Umbra",
  "PBT Splash",
  "KAT Goddess",
  "Experiments",
].map((name, i) => {
  const title = i < 8 ? "GMK " + name : name;
  return {
    motion: i < 3 ? name : null,
    ...entry(
      i === 10
        ? "deskmats-experimentation"
        : (i === 7 ? "" : "deskmat-") +
            title.toLowerCase().replaceAll(" ", "-"),
      title,
      "Deskmats",
      matNotes[i],
    ),
  };
});
const identities = {
  "logo-marideal": "MariDeal",
  "logo-design-velvet-keyboards": "Velvet Keyboards",
  "brand-design-skyhook-haulage-ltd": "Skyhook Haulage",
  "brand-design-bashir-trading": "Bashir Trading",
  "brand-design-elara": "Elara",
  "brand-design-snack-du-coin": "Snack du Coin",
};
const print = {
  "packaging-cannon-keys": "Cannon Keys packaging",
  "experimental-project-lolo-brochure-items": "LOLO brochure experiments",
  "advert-cookies-milk-stories": "Cookies & Milk Stories",
};
const websites = {
  "ventra-group": "Ventra Group",
  "lifecare-goals": "Lifecare Goals",
  "easy-clean-services": "Easy Clean Services",
  "svs-ltd": "SVS Ltd",
  "fair-automobile": "Fair Automobile",
  "coco-ads": "Coco Ads",
  "haylah-label": "Haylah Label",
};
const group = (names, category) =>
  Object.entries(names).map(([slug, title]) => entry(slug, title, category));
export const projects = [
  cisd,
  ventra,
  entry(
    "easy-fleet",
    "Easy Clean Services",
    "Vehicle graphics",
    "Van livery study showing how the blue and green bands align across the doors and body panels.",
    ["877", "ecs-logo-full"],
  ),
  entry(
    "surf",
    "Hilux Surf",
    "Vehicle graphics",
    "A landscape decal for the side of a Hilux Surf, shown on the vehicle and as a cutout design.",
    ["2282369084", "PrintSurfRightwithCutout"],
  ),
  ...mats,
  ...group(identities, "Identity"),
  entry(
    "ventra-identity",
    "Ventra Group & Ventra Indigenous",
    "Identity",
    "Logo variations, type and colour specifications for Ventra Group, alongside the Ventra Indigenous wordmark.",
    ["VentraLogoPortfolio", "ventra-indigenous-logo"],
  ),
  entry(
    "nubee",
    "Quincaillerie Nubee",
    "Print",
    "A 2027 wall calendar framed by hardware illustrations and a wide-format shop banner.",
    ["qn2027print", "qnbanner"],
  ),
  ...group(print, "Print"),
  ...group(websites, "Web"),
  {
    slug: "discovery",
    title: "Discovery Assistant",
    category: "Technology",
    images: ["./discovery-preview.png"],
    url: discoveryUrl,
    body: "I built a tool for HR technology consultants to capture interview answers and turn them into a structured requirements document.",
  },
  ...automation.map((a) => ({
    slug: "automation-" + a.n,
    title: [
      "Dual-brand invoicing",
      "Construction updates",
      "Automated publishing",
    ][Number(a.n) - 1],
    category: "Technology",
    images: [],
    body: a.name + " — " + a.problem + " " + a.solution,
    tools: a.tools,
  })),
];
export const categories = [
  "All",
  ...new Set(
    projects.flatMap((p) => (p.motion ? [p.category, "Motion"] : [p.category])),
  ),
];
