// Site content. Edit this file to change the text and projects.
// Screenshots go in images/ (e.g. cover: "images/archive.jpg").
// Projects without a cover show a layout drawing based on mapSeed.

window.SITE = {
  name: "Your Name",
  role: "Level Designer",
  tagline:
    "I design levels in Unreal, Unity and Hammer. Most of my time goes into blockout and playtesting, where the layout actually gets figured out.",
  location: "City, Country",
  email: "you@example.com",
  resume: "", // e.g. "images/resume.pdf"
  links: [
    { label: "GitHub", url: "https://github.com/Garn-Dev" },
    { label: "ArtStation", url: "" },
    { label: "LinkedIn", url: "" },
    { label: "itch.io", url: "" },
  ],
  process: [
    { name: "Paper first", text: "Top-down sketches and a beat chart before I open the editor." },
    { name: "Blockout", text: "Greybox at real scale and get the sightlines, cover and routes working." },
    { name: "Playtest", text: "Watch people play without helping them, note where they get stuck, change the level, repeat." },
    { name: "Hand off", text: "Lighting for guidance, scripting, and notes so art and code can build on it." },
  ],
  about: [
    "Write a few sentences about yourself here: how you got into level design, what kind of levels you like making, and what you're looking for next.",
  ],
  skills: {
    Engines: ["Unreal Engine 5", "Unity", "Hammer / Source 2"],
    Design: ["Blockout", "Combat spaces", "Pacing", "Player guidance", "Environmental storytelling"],
    Tools: ["Blueprints", "C#", "Trenchbroom", "Blender", "Photoshop", "Perforce", "Git"],
  },
};

// Projects. Fields: id (used in the URL), title, subtitle, year, engine, genre,
// role, duration, team, tags (for the filter), mapSeed, cover, video (YouTube id),
// summary, goals, beats, learnings, gallery.
//
// The line under the title on a level page shows genre | engine.
// To show something else, add e.g.  categories: ["Battle Royale", "Map Region", "Prototype"],
//
// Gallery: the first video (or the cover image) shows big at the top of the
// level page; everything else goes in a 2-column grid under the overview.
// Put files in the images/ folder, then list them:
//   gallery: [
//     { youtube: "dQw4w9WgXcQ", caption: "Full playthrough" },  // YouTube video id
//     { src: "images/archive-01.jpg", caption: "Reading room" },
//     { src: "images/archive-clip.mp4", caption: "Flood sequence" }, // short video file
//     "images/archive-02.jpg",                                    // caption is optional
//   ],
// Items show in the order listed. The `video` field above (if set) always goes first.
// With no video (and no cover image), the top of the page shows a
// "video coming soon" box. Add  video: "YOUTUBE_ID"  to fill it.
// Placeholder screenshots are named images/<id>-1.jpg ... -8.jpg: upload a
// real screenshot with the same name to replace one.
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
    gallery: [
      "images/sunken-archive-1.jpg",
      "images/sunken-archive-2.jpg",
      "images/sunken-archive-3.jpg",
      "images/sunken-archive-4.jpg",
      "images/sunken-archive-5.jpg",
      "images/sunken-archive-6.jpg",
      "images/sunken-archive-7.jpg",
      "images/sunken-archive-8.jpg",
    ],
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
    gallery: [
      "images/dustline-1.jpg",
      "images/dustline-2.jpg",
      "images/dustline-3.jpg",
      "images/dustline-4.jpg",
      "images/dustline-5.jpg",
      "images/dustline-6.jpg",
      "images/dustline-7.jpg",
      "images/dustline-8.jpg",
    ],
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
    gallery: [
      "images/ember-hollow-1.jpg",
      "images/ember-hollow-2.jpg",
      "images/ember-hollow-3.jpg",
      "images/ember-hollow-4.jpg",
      "images/ember-hollow-5.jpg",
      "images/ember-hollow-6.jpg",
      "images/ember-hollow-7.jpg",
      "images/ember-hollow-8.jpg",
    ],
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
    gallery: [
      "images/overgrowth-1.jpg",
      "images/overgrowth-2.jpg",
      "images/overgrowth-3.jpg",
      "images/overgrowth-4.jpg",
      "images/overgrowth-5.jpg",
      "images/overgrowth-6.jpg",
      "images/overgrowth-7.jpg",
      "images/overgrowth-8.jpg",
    ],
  },
];
