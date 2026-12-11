/*
 * ============================================================
 *  PORTFOLIO CONTENT: edit this file to make the site yours.
 * ============================================================
 *  Everything on the site (name, bio, projects, links) comes from here.
 *  You shouldn't need to touch the HTML to add or change projects.
 *
 *  Images: put files in /images and reference them like "images/my-shot.jpg".
 *  If a project has no `cover`, the site draws a generated top-down
 *  blockout map for it (seeded by `mapSeed`), so it never looks empty.
 */

window.SITE = {
  name: "Your Name",
  role: "Level Designer",
  tagline:
    "I build spaces that teach, surprise and pull players forward: from paper map to blockout to shipped level.",
  location: "Available for remote & on-site roles",
  email: "you@example.com",
  resume: "", // e.g. "images/resume.pdf"; leave empty to hide the button
  links: [
    { label: "GitHub", url: "https://github.com/Garn-Dev" },
    { label: "ArtStation", url: "" },
    { label: "LinkedIn", url: "" },
    { label: "itch.io", url: "" },
  ],
  stats: [
    { value: "6", label: "Levels shipped" },
    { value: "3", label: "Engines" },
    { value: "40+", label: "Playtests run" },
  ],
  about: [
    "I'm a level designer focused on readable layouts, strong pacing and environmental storytelling. I like to start on paper, move fast into greybox and let playtest data decide what stays.",
    "Replace this text with your own story: what drew you to level design, the kinds of spaces you love building, and what you're looking for next.",
  ],
  skills: {
    Engines: ["Unreal Engine 5", "Unity", "Hammer / Source 2"],
    Design: ["Blockout & greybox", "Combat spaces", "Pacing & beat charts", "Player guidance", "Environmental storytelling"],
    Tools: ["Blueprints", "C# scripting", "Trenchbroom", "Blender", "Photoshop", "Perforce / Git"],
  },
};

/*
 * PROJECTS
 * --------
 * id         : unique, used in the URL (project.html?id=...)
 * featured   : true = shown larger at the top of the grid
 * tags       : used for the filter buttons on the home page
 * cover      : optional image path; otherwise a blockout map is generated
 * video      : optional YouTube video ID (the part after watch?v=)
 * gallery    : optional list of { src, caption }
 * beats      : the level's flow, shown as a timeline
 */
window.PROJECTS = [
  {
    id: "sunken-archive",
    title: "The Sunken Archive",
    subtitle: "Flooded library infiltration level",
    year: "2026",
    engine: "Unreal Engine 5",
    genre: "Stealth / Immersive sim",
    role: "Solo level designer",
    duration: "8 weeks",
    team: "Solo",
    featured: true,
    tags: ["UE5", "Stealth", "Solo"],
    mapSeed: 41,
    cover: "",
    video: "",
    summary:
      "A vertical stealth level set in a half-flooded library. Rising water opens and closes routes, so the player has to re-read the space each time they come back to it.",
    goals: [
      "Give every encounter at least three valid approaches (stealth, traversal, distraction).",
      "Use water level as a pacing tool that reshapes the critical path twice.",
      "Guide the player with light and architecture, without waypoints.",
    ],
    beats: [
      { name: "Arrival", note: "Safe overlook that shows the archive dome, the landmark the player navigates by." },
      { name: "Reading Room", note: "First patrol encounter. Low risk, many hiding spots, teaches the vent network." },
      { name: "Floodgate", note: "The player drains the lower stacks, opening a new route and closing the old one." },
      { name: "Lower Stacks", note: "Tight, dark and tense. Guards have shorter sightlines here, which raises the pressure." },
      { name: "The Vault", note: "Climax: an open arena with verticality and one loud fallback option." },
      { name: "Escape", note: "Loops back over the opening area, now changed by the water, so the player gets a payoff." },
    ],
    learnings: [
      "Early playtesters missed the vent route entirely. Adding a single lit grate in the first room raised discovery from 2/8 to 7/8.",
      "The original vault was too open; splitting it with a collapsed shelf created a readable mid-point.",
    ],
    gallery: [],
  },
  {
    id: "dustline",
    title: "Dustline",
    subtitle: "Competitive 5v5 objective map",
    year: "2025",
    engine: "Source 2 (Hammer)",
    genre: "Multiplayer FPS",
    role: "Level designer",
    duration: "10 weeks",
    team: "Solo + 2 testers",
    featured: true,
    tags: ["Multiplayer", "Source 2", "Solo"],
    mapSeed: 7,
    cover: "",
    video: "",
    summary:
      "A three-lane bomb-defusal map in a desert rail yard. Built around balanced timings, clear callouts and a mid that rewards control without being mandatory.",
    goals: [
      "Matching rotate times between sites (within ±1.5s).",
      "Distinct, nameable callout areas so teams can communicate fast.",
      "No spawn-to-site sightline longer than 40m.",
    ],
    beats: [
      { name: "T Spawn", note: "Three exits, each committing to a lane." },
      { name: "Mid / Signal Tower", note: "Elevated control point with risky, rewarding crossings." },
      { name: "A Site: Depot", note: "Open site, long angles, favours defenders with utility." },
      { name: "B Site: Tunnels", note: "Close quarters, retake-friendly, two flank routes." },
    ],
    learnings: [
      "Timed every route with a bot run script; the first pass had B rotates 4s faster than A.",
      "Callout names were tested by asking testers to describe positions blind.",
    ],
    gallery: [],
  },
  {
    id: "ember-hollow",
    title: "Ember Hollow",
    subtitle: "Action-adventure dungeon",
    year: "2025",
    engine: "Unity",
    genre: "Action adventure",
    role: "Level & puzzle designer",
    duration: "6 weeks",
    team: "Team of 4",
    featured: false,
    tags: ["Unity", "Puzzle", "Team"],
    mapSeed: 113,
    cover: "",
    video: "",
    summary:
      "A hub-and-spoke dungeon built around one fire mechanic, taught, tested and twisted across five rooms before the boss.",
    goals: [
      "Introduce one mechanic and develop it with the teach → test → twist structure.",
      "Use a central hub so the player always knows where they are.",
    ],
    beats: [
      { name: "Hub", note: "Locked doors show the player the goals right away." },
      { name: "Teach", note: "A safe room: light a brazier, a door opens." },
      { name: "Test", note: "Light braziers under time pressure from enemies." },
      { name: "Twist", note: "Fire spreads on its own. Now it's a hazard as well as a tool." },
      { name: "Boss", note: "Arena that combines everything." },
    ],
    learnings: ["Shortcut unlocks back to the hub cut average backtracking time by roughly half."],
    gallery: [],
  },
  {
    id: "overgrowth",
    title: "Overgrowth",
    subtitle: "Open-area exploration blockout",
    year: "2024",
    engine: "Unreal Engine 5",
    genre: "Exploration",
    role: "Solo level designer",
    duration: "3 weeks",
    team: "Solo",
    featured: false,
    tags: ["UE5", "Exploration", "Solo"],
    mapSeed: 256,
    cover: "",
    video: "",
    summary:
      "A greybox study in guiding the player through a semi-open space using landmarks, sightlines and composition instead of UI.",
    goals: ["Navigate entirely by landmark.", "Reward curiosity with optional vistas and secrets."],
    beats: [
      { name: "Clearing", note: "The weenie (a ruined tower) is visible from the start." },
      { name: "Riverbed", note: "A natural funnel with optional side caves." },
      { name: "Ascent", note: "Switchbacks that reveal the tower from new angles." },
      { name: "Summit", note: "Payoff vista over the full route." },
    ],
    learnings: ["Testers reached the summit without any markers in 9 out of 10 runs."],
    gallery: [],
  },
];
