// Every word on the generated pages lives here. Rules: first person, real facts only,
// no em dashes, no hostnames/keys/internal machine names, no client names.

export const SITE = "https://masoncollier.com";
export const EMAIL = "masoncollier@masoncollier.com";
export const UPDATED = "2026-12-20";

export const PLACES = [
  ["Sheridan, Wyoming", "Gridhouse LLC"],
  ["Seminole County, Florida", "Central Florida"],
  ["Orange County, Florida", "Orlando"],
  ["Palm Beach County, Florida", "Jupiter"],
  ["Hendersonville, North Carolina", "Henderson County"],
  ["Western North Carolina", "Mountain region"],
];

export const PROJECTS = [
  {
    slug: "autodx", name: ["Auto", "DX"], title: "AutoDX", c: "#FF5A1F", tint: "255,90,31",
    year: "2026", status: "Live", role: "Product, design, code, hosting",
    stack: "TypeScript, Node.js, SQLite", url: "https://getautodx.com/", host: "getautodx.com",
    kind: "SoftwareApplication", category: "BusinessApplication",
    short: "Shop software for independent auto repair.",
    lede: "Shop management software for independent auto repair, built side by side with a working shop.",
    media: { video: "/film/autodx.mp4", poster: "/film/autodx.jpg", chrome: "getautodx.com/demo" },
    why: [
      "Most shop software is built by people who have never stood at a service counter. It is slow, it is full of screens nobody uses, and it charges extra for the parts that matter.",
      "I built AutoDX next to a real independent repair shop. When a tech said a screen took too many taps, it got fewer taps. When the front desk said they lose track of which car is where, the bay board happened. <strong>Every feature started as a complaint from someone doing the work.</strong>",
    ],
    feats: [
      ["Front desk", "Phone call to repair order", "Answer the phone and AutoDX asks the right questions, then writes the repair order from the answers."],
      ["Shop floor", "Bay board and tech board", "Every car, every bay, every tech on one screen. Drag a job to move it."],
      ["Diagnosis", "OBD scans and Ask AutoDX", "Plug in a scanner and the trouble codes land on the job. Ask questions about the car or the shop in plain English."],
      ["Inspections", "Red, yellow, green", "Digital inspections with photos the customer can see and approve from their phone."],
      ["Hands busy", "Dictate", "Talk instead of typing. Notes and concerns go straight onto the repair order."],
      ["Moving over", "Feels familiar on day one", "Labels from the shop's old system show up where people expect them, so nobody has to relearn their job."],
    ],
    how: [
      "AutoDX is a TypeScript app on our own hardware, with a second box inside the shop so the floor keeps working if the internet drops. Deploys swap versions with zero downtime, in the middle of a work day.",
      "Saves go through an outbox, so a flaky connection never loses a repair order, and every write is safe to retry. A new demo shop rebuilds itself every day so anyone can try it without signing up.",
    ],
    gallery: [["/shots/autodx-site.jpg", "getautodx.com"], ["/film/autodx.jpg", "Repair order"]],
  },
  {
    slug: "rally", name: ["Ral", "ly"], title: "Rally", c: "#F2668B", tint: "242,102,139",
    year: "2026", status: "Live", role: "Product, design, code, hosting",
    stack: "Cloudflare Workers, Durable Objects, D1", url: "https://playrally.us/", host: "playrally.us",
    kind: "SoftwareApplication", category: "EducationalApplication",
    short: "Live quiz games for classrooms.",
    lede: "Live quiz games for classrooms that show teachers what the class missed, not who the students are.",
    media: { video: "/film/rally.mp4", poster: "/film/rally.jpg", phone: "/film/rally-phone.mp4", phonePoster: "/film/rally-phone.jpg", chrome: "app.playrally.us" },
    why: [
      "Classroom game apps want student accounts, emails and profiles, and schools spend weeks checking where that data goes. Teachers just want to know which questions the class got wrong.",
      "So Rally collects almost nothing. <strong>Students join with a code and a made-up name. No account, no email, no profile.</strong> When a teacher wants to grade, the real names stay in the teacher's own browser and never reach the server.",
    ],
    feats: [
      ["Play", "Game modes", "Races, climbs, polls, typed answers, put-in-order and more, all from the same question set."],
      ["Play", "3D table tennis", "A full 3D paddle mode where right answers become shots. Runs on a classroom laptop."],
      ["Teach", "What did they miss?", "After every game Rally ranks the questions the class struggled with, so the reteach is obvious."],
      ["Teach", "Library and homework", "Save question sets, share them, and send a game home as homework."],
      ["Districts", "District controls", "Managers approve teachers, set data retention and sign in with the district's own SAML."],
      ["Rooms", "Classroom screens", "Turn a spare screen into a Rally display with a small kiosk image."],
    ],
    how: [
      "Rally is one Cloudflare Worker with live games on Durable Objects, so a game room lives next to its players and survives a student's Wi-Fi dropping. Students who drop out rejoin right where they were.",
      "Every game mode has an end-to-end test that plays a full game with fake students before anything ships.",
    ],
    gallery: [["/shots/playrally.jpg", "playrally.us"], ["/film/rally-phone.jpg", "Student phone"]],
  },
  {
    slug: "sentinelgrid", name: ["Sentinel", "Grid"], title: "SentinelGrid", c: "#8DB596", tint: "141,181,150",
    year: "2026", status: "Live", role: "Founder, systems, support",
    stack: "Cloudflare Workers, D1, our own agents", url: "https://sentinelgrid.us/", host: "sentinelgrid.us",
    kind: "Service",
    short: "Managed IT for small businesses.",
    lede: "Managed IT for small and medium businesses, with a help desk you can email any hour.",
    media: { img: "/shots/sentinelgrid.jpg", chrome: "sentinelgrid.us" },
    why: [
      "Small businesses get stuck between a nephew who is good with computers and an IT company that wants a long contract. Neither answers at 9pm when the printer dies before a deadline.",
      "SentinelGrid is <strong>one published monthly price, month to month, with a person reading every ticket.</strong> Remote fixes first, on site when hardware needs hands.",
    ],
    feats: [
      ["Desk", "Email any hour", "Every ticket is read by a person on our team, not a bot queue."],
      ["Portal", "Client portal", "Tickets, devices, documents and billing in one place for each client."],
      ["Devices", "Device management", "Our own agents keep computers updated, protected and reporting in."],
      ["Remote", "Remote support with consent", "We only connect when the person at the computer says yes, every time."],
      ["Phones", "A real support line", "Calls ring into a support center our staff clock into."],
      ["Safety", "Scam reports", "Clients forward a suspicious message and we report it to the right abuse desks."],
    ],
    how: [
      "Almost everything behind SentinelGrid is built in-house: the help desk, the portal, the mail pipeline, the phone menu and the device agents. That is the only way the price stays simple.",
      "The portal runs on Cloudflare Workers and D1. Device agents for Linux and Windows report in on a schedule and pause when idle so they stay cheap to run.",
    ],
    gallery: [["/shots/sentinelgrid.jpg", "sentinelgrid.us"]],
  },
  {
    slug: "hoalo", name: ["Hoa", "lo"], title: "Hoalo", c: "#4FBF7E", tint: "79,191,126",
    year: "2026", status: "Live", role: "Product, brand, code",
    stack: "Cloudflare Workers, D1, R2, Stripe Connect", url: "https://gethoalo.com/", host: "gethoalo.com",
    kind: "SoftwareApplication", category: "BusinessApplication",
    short: "The simple portal for self-managed HOAs.",
    lede: "The simple portal for self-managed HOAs, so the next treasurer can pick it up in an afternoon.",
    media: { img: "/shots/hoalo.jpg", chrome: "gethoalo.com" },
    why: [
      "Small HOAs run on volunteers, spreadsheets and a shared inbox. When the treasurer moves away, the records leave with them.",
      "Hoalo keeps dues, documents, requests and notices in one place that belongs to the HOA. <strong>Dues go straight to the HOA through Stripe Connect. The money never touches us.</strong>",
    ],
    feats: [
      ["Money", "Dues and autopay", "Owners pay online or set up autopay. Every payment lands on a clear ledger."],
      ["Records", "Documents", "Bylaws, minutes and budgets in one place, kept when the board changes."],
      ["Requests", "Architectural requests", "Owners ask, the committee approves or declines, and it is all on record."],
      ["Notices", "Announcements and violations", "Send notices to every lot and keep a history of what was sent."],
    ],
    how: [
      "Hoalo is a Cloudflare Worker with D1 for data and R2 for files. The brand is built around street signs: sign green, flag red and curb yellow.",
      "I named it, designed it and launched the site and the app on the same day.",
    ],
    gallery: [["/shots/hoalo.jpg", "gethoalo.com"]],
  },
  {
    slug: "verifyblox", name: ["Verify", "Blox"], title: "VerifyBlox", c: "#5B86FF", tint: "91,134,255",
    year: "2026", status: "Live", role: "Product, code, servers",
    stack: "Node.js, Discord API, Roblox OAuth", url: "https://verifyblox.xyz/", host: "verifyblox.xyz",
    kind: "SoftwareApplication", category: "SocialNetworkingApplication",
    short: "Link Roblox and Discord once.",
    lede: "A Discord bot and web app that links Roblox and Discord accounts with Roblox's own sign-in.",
    media: { img: "/shots/verifyblox.jpg", chrome: "verifyblox.xyz" },
    why: [
      "Roblox communities live on Discord, and server owners need to know who is who. The old way was pasting a code into your Roblox profile and hoping the bot noticed.",
      "VerifyBlox uses <strong>Roblox's own sign-in, so your Roblox password never touches us.</strong> Verify once and every server running VerifyBlox knows you.",
    ],
    feats: [
      ["Link", "Roblox sign-in", "Official OAuth instead of profile codes."],
      ["Roles", "Group ranks to roles", "Discord roles follow Roblox group ranks automatically."],
      ["Safety", "Alt blocking", "New or suspicious accounts can be held back before they cause trouble."],
      ["Reach", "Translations", "The bot speaks the server's language."],
    ],
    how: [
      "VerifyBlox runs on my own small servers. The main one handles traffic and a standby watches it, ready to take over if it goes quiet.",
      "Deploys check each part after restarting it and roll back on their own if something fails. It is 13+ only.",
    ],
    gallery: [["/shots/verifyblox.jpg", "verifyblox.xyz"]],
  },
  {
    slug: "wrench-crew", name: ["Wrench ", "Crew"], title: "Wrench Crew", c: "#FFC53D", tint: "255,197,61",
    year: "2026", status: "On Roblox", role: "Game design, scripting",
    stack: "Roblox Studio, Luau", url: "https://www.roblox.com/games/132265305304097/Wrench-Crew", host: "Roblox", cta: "Play Wrench Crew on Roblox",
    kind: "VideoGame",
    short: "A co-op auto repair game on Roblox.",
    lede: "A co-op auto repair game on Roblox, made with Synapse Studios.",
    media: { video: "/film/wrench.mp4", poster: "/film/wrench.jpg", chrome: "roblox.com/games/wrench-crew" },
    why: [
      "After building real shop software, I wanted to build the fun version. Wrench Crew is a garage you run with friends.",
      "Customers pull into the bays with something broken. <strong>You check them in at the front desk, fix the car step by step, keep their mood up and get paid at the register.</strong>",
    ],
    feats: [
      ["Desk", "Front desk", "NPC customers walk in, check in, wait, and pay when the car is done."],
      ["Bays", "Real repair steps", "Each job is a set of hands-on steps, like pouring oil between the lines."],
      ["Crew", "Ranks and private servers", "Owners and managers spend shop funds and set roles for the crew."],
      ["Shop", "Upgrades", "Earn cash, upgrade the shop and take on bigger jobs."],
    ],
    how: [
      "Built in Roblox Studio with Luau. The studio is kept plugin-free on purpose, because Roblox plugins are a common way for backdoors to get into games.",
      "Published under Synapse Studios, the game studio I work with.",
    ],
    gallery: [["/shots/wrench-task.jpg", "Oil change step"], ["/shots/wrench-lift.jpg", "Bay 1"], ["/shots/wrench-counter.jpg", "Parts counter"], ["/shots/wrench-site.jpg", "Studio page"]],
  },
  {
    slug: "gridhouse", name: ["Grid", "house"], title: "Gridhouse LLC", c: "#4D74FF", tint: "46,91,255",
    year: "2026", status: "Live", role: "Founder, design, code",
    stack: "WebGL, Cloudflare Workers", url: "https://gridhousellc.com/", host: "gridhousellc.com",
    kind: "WebSite",
    short: "The company behind all of it.",
    lede: "The company that owns and runs everything on this site.",
    media: { img: "/shots/gridhouse.jpg", chrome: "gridhousellc.com" },
    why: [
      "Gridhouse LLC is the legal home for the products: the contracts, the support, the phone line and the brand. Each product stands on its own, and Gridhouse is the house they live in.",
      "The company site had to feel as new as the products. <strong>It opens by flying through each company's logo, drawn in thousands of live 3D dots, then plays the real products.</strong>",
    ],
    feats: [
      ["Motion", "Living logos", "WebGL dots form each company's mark in 3D, with a 2D fallback for computers without a graphics card."],
      ["Trust", "Is this really us?", "A checker that tells you whether a domain or email address actually belongs to Gridhouse."],
      ["Contact", "The right door", "A contact router that sends you to the right company instead of a generic inbox."],
      ["Ops", "The portal", "Staff, mail, tickets, sign-in and approvals for every company in one portal."],
    ],
    how: [
      "The site is static pages on Cloudflare Workers with a small shared WebGL engine. Phone: (307) 463-8660. Address: Sheridan, Wyoming.",
    ],
    gallery: [["/shots/gridhouse.jpg", "gridhousellc.com"]],
  },
];

export const TIMELINE = [
  ["Oct 2026", "Wrench Crew goes live on Roblox", "The first game I worked on ships with Synapse Studios."],
  ["Oct 2026", "Gridhouse LLC becomes the home for everything", "Every product, contract and footer moves under one company."],
  ["Nov 2026", "Rally becomes its own app", "Its own domain, sign-in and a district center for managers."],
  ["Dec 2026", "Hoalo launches", "Named, branded, built and launched in one push."],
  ["Dec 2026", "3D table tennis in Rally", "A full 3D paddle game mode for classrooms."],
  ["Dec 2026", "New Gridhouse site", "Living 3D logos and films of the real products."],
  ["Dec 2026", "AutoDX goes faster and smarter", "Fast mode, OBD scans on the repair order and a background assistant."],
  ["Dec 2026", "This site", "Designed and built from scratch."],
];

export const NOW = [
  ["AutoDX", "Getting more shops on it, and making big shops feel as fast as small ones."],
  ["Rally", "Working with districts on sign-in and data controls."],
  ["Gridhouse", "Single sign-on for every company device through our own portal."],
  ["SentinelGrid", "Keeping client computers updated, protected and boring."],
];

export const USES = [
  ["Build", [
    ["Cloudflare Workers", "Most of what I ship runs here, with D1 for data, R2 for files and Durable Objects for anything live."],
    ["TypeScript and Node.js", "AutoDX and the bots."],
    ["SQLite", "The right database far more often than people think."],
    ["Roblox Studio and Luau", "Games, with no third-party plugins."],
    ["WebGL", "When a page needs to move."],
  ]],
  ["Run", [
    ["Raspberry Pis", "Small, cheap, quiet servers, each with a standby."],
    ["Docker", "For anything that needs a full box."],
    ["Tailscale", "Private network between every machine I run."],
    ["Our own device agents", "Linux and Windows fleets that report in, update and open tickets."],
  ]],
  ["Business", [
    ["Stripe", "Payments, Connect for Hoalo and company cards."],
    ["Telnyx", "The company phone line and the support center."],
    ["Our own portal", "Mail, tickets, chat, sign-in and approvals."],
    ["Jira", "Dev work and outages, in the open with the team."],
  ]],
  ["Desk", [
    ["Mac", "Where everything gets built."],
    ["Claude", "A second pair of hands for code and ops."],
    ["Fonts on this site", "Geist, Geist Mono and Instrument Serif."],
  ]],
];
