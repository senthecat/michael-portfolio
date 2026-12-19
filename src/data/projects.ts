export type Category = 'cs' | 'me';

export interface ProjectLink {
  github?: string;
  demo?: string;
  video?: string;
}

export type ProjectStatus = 'in-progress' | 'complete';

export interface ProjectModel {
  src: string;
  label: string; // tab name when a project has several models, e.g. 'PCB' or 'Enclosure'
  color?: string; // STL files carry no color; defaults to a neutral gray
}

export interface ProjectUpdate {
  date: string; // 'YYYY-MM-DD', or 'YYYY-MM' when the day isn't known; shown as 'Oct 15, 2026' / 'May 2026'
  title: string;
  text: string;
  media?: MediaItem;
}

// A photo, video or YouTube URL, optionally with a caption (and a poster frame for videos).
// `loop` marks a short clip that autoplays muted on repeat, like a GIF.
export type MediaItem = string | { src: string; caption?: string; poster?: string; loop?: boolean };

export const mediaSrc = (m: MediaItem) => (typeof m === 'string' ? m : m.src);
export const mediaCaption = (m: MediaItem) => (typeof m === 'string' ? undefined : m.caption);
export const mediaPoster = (m: MediaItem) => (typeof m === 'string' ? undefined : m.poster);
export const mediaLoop = (m: MediaItem) => (typeof m === 'string' ? false : !!m.loop);

export interface Project {
  id: string;
  category: Category;
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  bullets: string[];
  tech: string[];
  date?: string;
  status?: ProjectStatus;
  // Photos (.jpg/.png/.webp), videos (.mp4/.webm) or YouTube URLs. The first item is the card thumbnail.
  media: MediaItem[];
  // Interactive 3D models (.glb, .gltf or .stl), shown in a 360° viewer on the project page.
  models?: ProjectModel[];
  links?: ProjectLink;
  // Newest first. Shown as a timeline on the project page.
  updates?: ProjectUpdate[];
}

// ---------------------------------------------------------------------------
// Asset image helper — resolves paths relative to src/assets/.
// Change ASSETS_BASE to point at a different root if needed.
// ---------------------------------------------------------------------------
const ASSETS_BASE = `${import.meta.env.BASE_URL}assets`;
const img = (path: string) => `${ASSETS_BASE}/${path}`;
const photo = (path: string, caption?: string): MediaItem => ({ src: img(path), caption });
// Videos are converted to .mp4 with a matching '<name>_poster.jpg' frame alongside.
// Pass loop = true for short clips that should play like a GIF.
const vid = (path: string, caption?: string, loop = false): MediaItem => ({
  src: img(path),
  caption,
  poster: img(path.replace(/\.mp4$/, '_poster.jpg')),
  loop,
});

// ---------------------------------------------------------------------------
// Project data
// ---------------------------------------------------------------------------
export const projects: Project[] = [
  // Shown in this order on the home page: projects with real photos and videos first.
  {
    id: 'corvette-engine-swap',
    category: 'me',
    slug: 'corvette-engine-swap',
    title: '1984 C4 Corvette 383 Stroker Engine Swap',
    shortDescription:
      'Replacing the failed factory V8 in a 1984 C4 Corvette with a 383 stroker on a Gen I small-block Chevy roller block, mated to the original Doug Nash 4+3 manual. EFI conversion in design.',
    longDescription:
      "I've been working on a 1984 C4 Corvette since 2025. It came with a non-running factory V8 that leaked oil from the rear main seal. When I tore the engine down, I found a spun bearing that had damaged the block's main journal beyond repair, so I'm replacing it with a 383 stroker built on a Gen I small-block Chevy roller block. The replacement came partially built, with only the heads, rockers, and crank, so finishing the assembly has been up to me. It runs aftermarket AFR heads and a Summit Racing SUM-K8802 cam and backs up to the car's original Doug Nash 4+3 manual. The engine is going into the car now, and I'm designing a Holley Sniper 2 EFI conversion to replace the factory Cross-Fire Injection.",
    bullets: [
      'Pulled the non-running, oil-leaking factory V8 and tore it down, finding a spun bearing that damaged the block’s main journal beyond repair; replaced it with a 383 stroker on a Gen I small-block Chevy roller block.',
      'Completed assembly of the partially built engine (it came with only the heads, rockers, and crank), extracting seized and broken bolts and sourcing replacements for aged parts.',
      'Integrated the stroker with the original chassis and Doug Nash 4+3 manual: matched a 153-tooth flywheel to the bellhousing, starter, and clutch, confirmed external balance, and chose a short reverse-rotation water pump to keep the serpentine drive aligned.',
      'Designing a Holley Sniper 2 EFI conversion with a return-style fuel system (PTFE-lined -6 AN supply, -4 AN return, ethanol-rated), and sizing a 140–160 A alternator and an electric puller fan for the added load and heat.',
      'Researched 1984-specific header fitment and California smog referee rules for engine swaps, working from the factory service manual, C4 owner forums, and rebuild guides; compared vendors and managed the budget.',
    ],
    tech: [
      '383 Stroker (Gen I SBC Roller)',
      'Doug Nash 4+3',
      'Holley Sniper 2 EFI',
      'AFR Heads',
      'Summit SUM-K8802 Cam',
      'Engine Assembly',
      'Drivetrain Integration',
      'Fuel System Design',
    ],
    date: '2025 – Present',
    status: 'in-progress',
    media: [
      photo('me/corvette/engine_transmission_stand.jpg', 'Engine and transmission mated and on the hoist, ready to go in'),
      photo('me/corvette/rear_in_garage.jpg', 'The car before the swap'),
      photo('me/corvette/spun_bearings.jpg', 'Failed bearings from the original engine'),
      photo('me/corvette/spun_crank.jpg', 'Crankshaft damage from the spun bearing'),
      photo('me/corvette/topside_bare.jpg', 'The 383 short block'),
      photo('me/corvette/rotating_assembly.jpg', 'Stroker rotating assembly in the block'),
      vid('me/corvette/img_4466.mp4', 'The 383 on the stand'),
      photo('me/corvette/bolt_stuck.jpg', 'A seized bolt, one of the problems along the way'),
      photo('me/corvette/engine_next_to_car.jpg', 'The assembled 383 next to the car'),
      photo('me/corvette/spray_paint_bellhousing.jpg', 'Painting the bellhousing'),
      photo('me/corvette/engine_going_in_car.jpg', 'Lowering the engine into the car'),
    ],
    links: {},
    updates: [
      {
        date: '2026-10-15',
        title: 'Engine going in',
        text: 'Mated the Doug Nash 4+3 to the engine and started lowering them into the car with the hoist.',
        media: photo('me/corvette/engine_going_in_car.jpg', 'Lowering the engine into the car'),
      },
      {
        date: '2026-10-13',
        title: 'Prepping the transmission',
        text: 'Painted the bellhousing before mating it to the engine.',
        media: photo('me/corvette/spray_paint_bellhousing.jpg', 'Painting the bellhousing'),
      },
      {
        date: '2026-09-21',
        title: 'Engine assembled',
        text: 'The 383 is assembled and sitting next to the car, ready for install.',
        media: photo('me/corvette/engine_next_to_car.jpg', 'The assembled 383 next to the car'),
      },
      {
        date: '2026-05',
        title: 'Finishing the engine',
        text: 'Assembling the partially built 383 on the stand, extracting seized and broken bolts and replacing aged parts along the way.',
        media: vid('me/corvette/img_4466.mp4', 'The 383 on the stand'),
      },
      {
        date: '2026-03-21',
        title: 'Teardown and diagnosis',
        text: 'Tore down the original V8 and found a spun bearing that had damaged the block’s main journal beyond repair. The plan became a 383 stroker on a Gen I roller block.',
        media: photo('me/corvette/spun_bearings.jpg', 'Failed bearings from the original engine'),
      },
      {
        date: '2026-02-24',
        title: 'Before the swap',
        text: 'The Corvette in the garage before the engine swap.',
        media: photo('me/corvette/rear_in_garage.jpg', 'The car before the swap'),
      },
    ],
  },
  {
    id: 'autonomous-robot',
    category: 'me',
    slug: 'autonomous-pathing-robot',
    title: 'Autonomous Pathing Robot',
    shortDescription:
      'Autonomous robot for a head-to-head MAE 106 competition. I designed the PD heading controller and the checkpoint system that sequences it through the course.',
    longDescription:
      "Built by a four-person team in MAE 106 (Mechanical Systems Lab) for the end-of-quarter head-to-head class competition, the robot had to complete the course on its own, with no remote control. As the team's controller designer, I was responsible for keeping it on heading and moving it through the course in the right order.",
    bullets: [
      'Implemented closed-loop heading control on the microcontroller, using magnetometer feedback in a PD (proportional-derivative) loop.',
      'Tuned the controller gains experimentally on the robot to reduce overshoot and steady-state heading drift.',
      'Used a drivetrain-mounted limit switch as a distance sensor, giving the controller a measure of how far the robot had traveled.',
      'Built a checkpoint system on top of the heading and distance feedback to sequence the robot through the course autonomously.',
    ],
    tech: ['Arduino', 'C++', 'PD Control', 'Closed-Loop Control', 'Magnetometer', 'Limit Switch'],
    date: 'Mar 2026',
    status: 'complete',
    media: [
      vid('me/autonomous-robot/moving.mp4', 'Autonomous run outdoors'),
      vid('me/autonomous-robot/fire_slow.mp4', 'Drive mechanism actuating (slow motion)'),
      vid('me/autonomous-robot/single_fire.mp4', 'A single actuation of the drive mechanism'),
      vid('me/autonomous-robot/img_3513.mp4', 'Gear train turning the drive wheel'),
      photo('me/autonomous-robot/wiring.jpg', 'Electronics: Arduino (Elegoo Uno R3) and breadboard wiring'),
      vid('me/autonomous-robot/img_3522.mp4', 'Tuning on the bench'),
      vid('me/autonomous-robot/challenges.mp4', 'Indoor test run'),
    ],
    links: {},
  },
  {
    id: 'steno-keyboard',
    category: 'cs',
    slug: 'stenography-keyboard',
    title: 'Stenography Keyboard',
    shortDescription:
      'Custom USB HID keyboard with nRF52840 firmware, hand-routed KiCad PCB, and 3D-printed enclosure.',
    longDescription:
      'A fully custom stenography keyboard designed from the ground up — from schematic capture and PCB fabrication to firmware development and physical assembly. The goal was to achieve professional-grade HID latency in a compact, self-contained device.',
    bullets: [
      'Designed a multi-layer PCB in KiCad: schematic capture, component placement, hand-routed traces, and DRC/ERC sign-off before sending to fab.',
      'Sourced and soldered all SMD and through-hole components; validated signal integrity with an oscilloscope and logic analyzer.',
      'Wrote nRF52840 firmware in C: event-driven key-matrix scanning with diode isolation to support full n-key rollover without ghosting.',
      'Optimized USB HID report loop to achieve ~3 ms end-to-end latency vs. ~20 ms on a serial-over-USB baseline, benchmarked over 200+ keystroke samples.',
      'Designed and 3D-printed a two-piece enclosure prototype with snap-fit tolerancing; iterated twice based on fitment and cable routing.',
      'Implemented non-blocking firmware architecture (no busy-waits) to keep the main loop deterministic and real-time safe.',
    ],
    tech: ['nRF52840', 'C', 'KiCad', 'USB HID', 'SolidWorks', '3D Printing', 'Oscilloscope', 'Logic Analyzer'],
    date: '2025-2026',
    media: [
      photo('cs/steno/fully_assembled.jpg', 'Fully assembled in its 3D-printed case'),
      photo('cs/steno/keycaps_on.jpg', 'Keycaps on, with the microcontroller wired up'),
      photo('cs/steno/done_soldering.jpg', 'All switches soldered to the PCB'),
      photo('cs/steno/steno_pcb.png', '3D render of the PCB from KiCad'),
      vid('cs/steno/printing_case.mp4', 'Printing the case'),
    ],
    models: [{ src: img('cs/steno/steno_pcb.glb'), label: 'PCB' }],
    links: {
      github: 'https://github.com/senthecat',
    },
    updates: [
      {
        date: '2026-03-10',
        title: 'Fully assembled',
        text: 'Printed the case and assembled the finished keyboard.',
        media: photo('cs/steno/fully_assembled.jpg', 'Fully assembled in its 3D-printed case'),
      },
      {
        date: '2026-02-26',
        title: 'Keycaps on',
        text: 'Switches soldered, keycaps installed, and the microcontroller wired up.',
        media: photo('cs/steno/keycaps_on.jpg', 'Keycaps on, with the microcontroller wired up'),
      },
    ],
  },
  {
    id: 'c4-led-taillights',
    category: 'cs',
    slug: 'c4-corvette-led-taillights',
    title: 'C4 Corvette Custom LED Tail Lights',
    shortDescription:
      'Addressable-LED replacements for the four round tail lamps on my 1984 C4 Corvette: 104 LEDs per lamp, one RP2040 per side, designed against FMVSS 108. In the design phase.',
    longDescription:
      "Custom internals for all four round tail lamps on a 1984–1990 C4 Corvette, as a companion to my engine swap. Each lamp is a round board of 104 SK6812 LEDs, and one RP2040 controller per side drives both of that side's lamps, reading the car's tail, brake and turn circuits through optocouplers. Before building anything, I wrote the design up as a traceable requirements set: from FMVSS 108 and SAE rules down to individual parts and firmware functions, with every open question tracked until it is measured or tested. The project is in the design phase; the controller gets breadboarded before any PCBs are ordered.",
    bullets: [
      'Wrote a traceable requirements spec in StrictDoc covering regulatory (FMVSS 108, SAE J586), system, electrical, optical, firmware and mechanical requirements, each with a verification method, plus a decision log of alternatives and when to revisit each choice.',
      'Laid out 104 SK6812 RGB LEDs per lamp on an 8 mm grid, rasterized as a ring and split into four 26-LED chains so a single dead LED takes out at most a quarter of one lamp.',
      'Planned one RP2040 per side using all 8 PIO state machines to drive 8 LED chains in hardware, with an XY framebuffer, anti-aliased circle edges, and a sequential turn sweep that overrides stop only on the signaling side.',
      'Used the factory tail, brake and turn circuits only as optocoupler trigger inputs, taking brake from the stop-switch wire so the stop function lights within a 10 ms target instead of waiting on flasher timing.',
      'Designed the power path: a dedicated fused 12 AWG feed, P-channel MOSFET reverse-polarity protection and a TVS, local 12 V to 5 V conversion on each lamp board, and dormant mode targeting under 2 mA standby. Simulated the input protection in Falstad and flagged a conflict between the TVS clamp voltage and the buck converter’s input rating.',
      'Rendered concepts of the look in Blender before committing to hardware.',
    ],
    tech: ['RP2040 (PIO)', 'SK6812 LEDs', 'C', 'PCB Design', 'FMVSS 108', 'StrictDoc', 'Falstad', 'Blender'],
    date: '2026 – Present',
    status: 'in-progress',
    media: [
      vid('cs/taillights/render_v3.mp4', 'Blender concept render (v3)', true),
      vid('cs/taillights/render_v2.mp4', 'Blender concept render (v2)', true),
    ],
    links: {},
    updates: [
      {
        date: '2026-10-17',
        title: 'Requirements written',
        text: 'Wrote the full requirements set and decision log in StrictDoc, from FMVSS 108 down to parts and firmware.',
      },
      {
        date: '2026-09-14',
        title: 'Concept render v3',
        text: 'Refined the Blender render of the lamp.',
        media: vid('cs/taillights/render_v3.mp4', 'Blender concept render (v3)', true),
      },
      {
        date: '2026-09-12',
        title: 'First concept renders',
        text: 'Modeled the lamp in Blender to work out the look before designing hardware.',
        media: vid('cs/taillights/render_v2.mp4', 'Blender concept render (v2)', true),
      },
      {
        date: '2026-08',
        title: 'Input protection simulation',
        text: 'Simulated the TVS and zener input protection in Falstad.',
      },
    ],
  },
  {
    id: 'cable-cruisers',
    category: 'me',
    slug: 'cable-cruisers',
    title: 'Cable Cruisers: Cable-Crawling Camera Robot',
    shortDescription:
      'Senior design project: a compact robot that crawls a 20 m cable in the desert, streaming and recording 4K video. I’m Project Lead and handle controls and video streaming.',
    longDescription:
      'Cable Cruisers is a compact cable-crawling robot designed to traverse a roughly 20-meter cable in the dry desert climate of Burns Piñon Ridge Reserve, the UC Natural Reserve near Yucca Valley. It will stream and record an art exhibition for three months, running unattended through heat, wind, and power or network outages while hanging safely over visitors. Fall quarter is design; winter is the build and field testing.',
    bullets: [
      'As Project Lead, I’m the main contact between our sponsor and the team. I run our meetings, assign roles and tasks, and keep everyone on track for our milestones.',
      'I keep complete, organized documentation of the team’s work throughout the project.',
      'I’m responsible for controls: integrating the sensors that monitor and track the robot, like Hall-effect end-of-wire detection with a backup limit switch.',
      'I’m also responsible for video streaming. The robot sends live and recorded 4K video over the internet to a domain of the sponsor’s choosing, and uses cyclic recording so it never stops: once storage fills, it overwrites the oldest footage, keeping up to 3 days.',
    ],
    tech: [
      'Project Leadership',
      'Sensors & Controls',
      '4K Video Streaming',
      'Hall-Effect Sensing',
      'Requirements Engineering',
      'Documentation',
    ],
    date: '2026 – Present',
    status: 'in-progress',
    media: [
      photo('me/cable-cruisers/michael_sketch.jpg', 'My concept sketch: worm-geared stepper drive, slip-ring camera mount, Hall-effect end detection'),
    ],
    links: {},
    updates: [
      {
        date: '2026-11-02',
        title: 'Preliminary Design Review',
        text: 'Presented our preliminary design. I covered the functional requirements, the sensors and controls subsystem, the control logic, and the timeline. Next up: concept finalization and a BOM by Nov 13.',
      },
      {
        date: '2026-10-30',
        title: 'Requirements documented',
        text: 'Finished the first full set of functional, performance, constraint and design requirements, each traced to a stakeholder need.',
      },
      {
        date: '2026-10-29',
        title: 'Concept sketches',
        text: 'Each of us sketched concepts. Mine had two: a stepper motor driving the wheels through a 28:1 worm gear with the 4K camera on a planetary-gear mount, and a gear-driven camera on a slip ring. Both used Hall-effect sensors to find magnets at each end of the 20 m cable.',
        media: photo('me/cable-cruisers/michael_sketch.jpg', 'My concept sketch'),
      },
      {
        date: '2026-10-22',
        title: 'Problem definition',
        text: 'Presented the problem definition: who the robot serves, where it runs, and what it has to survive.',
      },
    ],
  },
  {
    id: 'checkers-ai',
    category: 'cs',
    slug: 'checkers-mcts-ai',
    title: 'Checkers AI: Monte Carlo Tree Search',
    shortDescription:
      'A C++ checkers agent for CS 171 (Artificial Intelligence) that plays by Monte Carlo Tree Search, with heuristic-guided rollouts and a material-based evaluation, on a 2.5-second budget per move.',
    longDescription:
      "For UC Irvine's CS 171 checkers tournament, each student writes an agent that plugs into a shared game engine and plays the course's Poor, Average and Good sample AIs. My agent is written in C++ and chooses moves with Monte Carlo Tree Search (MCTS): instead of hand-tuning a deep minimax search, it plays thousands of fast simulated games from the current position and keeps the move that the search visited most. I built the search tree, the rollout policy and the evaluation myself on top of the course's board and move-generation code.",
    bullets: [
      'Implemented the four MCTS phases in C++: UCT selection (exploration constant C = 1.4), expansion of one untried move at a time, simulation, and backpropagation of win/tie/loss scores up the tree.',
      'Runs as many search iterations as fit in a 2.5-second time budget per move, then plays the most-visited child of the root; a position with only one legal move is answered instantly.',
      'Replaced purely random rollouts with a guided policy that scores each move: +2 per jump captured, +3 for promoting to a king, +0.5 for moving to an edge where it can’t be captured, with 15% of moves kept random so simulations stay varied.',
      'Capped rollouts at 4× the board height in plies; a rollout that hits the cap is scored by a material evaluation (kings worth 1.5 men) instead of being thrown away, and ties count as half a win.',
      'Searched in place on a single board: each iteration counts the moves it plays and undoes them afterward, so no board copies are made in the hot loop. The tree is freed recursively after every move.',
      'Tuned the exploration constant, rollout depth, randomness and time limit by playing the agent against the course’s sample AIs.',
    ],
    tech: ['C++', 'Monte Carlo Tree Search', 'UCT', 'Game AI', 'Heuristic Search', 'Python'],
    date: 'Dec 2026',
    status: 'complete',
    media: [
      photo('cs/checkers-ai/mcts_overview.jpg', 'How the agent picks a move: Monte Carlo Tree Search over checkers positions'),
    ],
    links: {
      github: 'https://github.com/senthecat/checkers_student_AI',
    },
  },
  {
    id: 'esp32-messaging',
    category: 'cs',
    slug: 'esp32-remote-messaging',
    title: 'ESP32 Remote Messaging System',
    shortDescription:
      'WiFi-connected ESP32 device that receives server-routed messages and displays them on a 16×2 LCD with scrolling text.',
    longDescription:
      'An end-to-end IoT messaging pipeline: a web front-end posts text to an AWS-hosted server, which filters and routes messages to registered ESP32 devices. The device persists messages in EEPROM and lets the user cycle through them on a character LCD.',
    bullets: [
      'Provisioned an AWS EC2 instance and wrote a lightweight Node.js message-broker that receives POST requests from the web UI and routes them to registered device IDs.',
      'Built a React-based web textbox UI for composing and sending messages; deployed to S3 with CloudFront distribution.',
      'Implemented WiFi provisioning and HTTP polling on the ESP32 using the Arduino framework; device reconnects automatically on drop.',
      'Stored up to 16 messages in EEPROM with a circular-buffer layout to survive power cycles without an RTC or SD card.',
      'Wrote a smooth scrolling-text renderer for the 16×2 character LCD, driven by a non-blocking timer ISR.',
      'Added a hardware debounced push-button that cycles the display to the next queued message.',
    ],
    tech: ['ESP32', 'C++', 'Arduino', 'AWS EC2', 'Node.js', 'React', 'EEPROM', 'LCD', 'WiFi', 'HTTP'],
    date: '2023',
    media: [
      img('cs/esp32_architecture.png'),
      img('cs/esp32_hardware.png'),
      img('cs/esp32_webui.png'),
    ],
    links: {
      github: 'https://github.com/senthecat',
    },
  },
  {
    id: 'ninja-h2r',
    category: 'me',
    slug: 'kawasaki-ninja-h2r-cad',
    title: 'Kawasaki Ninja H2R — Full CAD Assembly',
    shortDescription:
      'High-fidelity parametric SolidWorks assembly of the Kawasaki Ninja H2R, including complex aerodynamic surface geometry.',
    longDescription:
      'A from-scratch SolidWorks recreation of the Kawasaki Ninja H2R supercharged motorcycle. The project focused on advanced surface modeling for the aerodynamic bodywork and correct assembly constraints across a multi-part hierarchy. Every major sub-assembly (frame, fairings, engine block silhouette, swingarm) was modeled as an independent part file and mated into a top-level assembly.',
    bullets: [
      'Broke the motorcycle into logical sub-assemblies (chassis, aerodynamic fairings, powertrain silhouette, suspension linkages) to keep the feature tree manageable.',
      'Used SolidWorks Surface tools (lofted surfaces, boundary surfaces, filled surfaces) to recreate the compound-curved fairings and the distinctive aerodynamic winglets.',
      'Applied parametric dimensions and design tables so key geometry (wheelbase, fairing height, wing chord) can be modified globally without rebuilding.',
      'Defined assembly mates (coincident, concentric, distance) to ensure correct DOF constraints; ran interference detection to verify no part overlaps.',
      'Referenced manufacturer drawings, press photos, and scaled 3-view blueprints to validate overall proportions against real-world dimensions.',
      'Rendered final assembly in SolidWorks Visualize for presentation-quality output.',
    ],
    tech: ['SolidWorks', 'Surface Modeling', 'Parametric Design', 'Assembly Mates', 'SolidWorks Visualize', 'Technical Drawing'],
    date: '2024',
    media: [
      img('me/h2r_isometric.png'),
      img('me/h2r_fairing.png'),
      img('me/h2r_frame.png'),
    ],
    links: {},
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
export const getProjectsByCategory = (cat: Category): Project[] =>
  projects.filter((p) => p.category === cat);

export const getProjectBySlug = (cat: Category, slug: string): Project | undefined =>
  projects.find((p) => p.category === cat && p.slug === slug);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// '2026-10-15' → 'Oct 15, 2026'; '2026-05' → 'May 2026'. Anything else is shown as written.
export const formatUpdateDate = (date: string): string => {
  const m = date.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/);
  if (!m) return date;
  const month = MONTHS[Number(m[2]) - 1];
  return m[3] ? `${month} ${Number(m[3])}, ${m[1]}` : `${month} ${m[1]}`;
};

// Latest updates across all projects, newest first.
export const getRecentUpdates = (limit: number): { project: Project; update: ProjectUpdate }[] =>
  projects
    .flatMap((project) => (project.updates ?? []).map((update) => ({ project, update })))
    .sort((a, b) => b.update.date.localeCompare(a.update.date))
    .slice(0, limit);

// Small pre-cropped tiles for the home page mosaic, generated from the project photos.
export const heroTiles: string[] = [
  'me_corvette_engine_transmission_stand',
  'me_corvette_engine_next_to_car',
  'me_corvette_rotating_assembly',
  'me_corvette_topside_bare',
  'me_corvette_engine_going_in_car',
  'me_corvette_rear_in_garage',
  'me_corvette_spun_crank',
  'me_corvette_img_4466',
  'me_autonomous-robot_wiring',
  'me_autonomous-robot_moving',
  'me_autonomous-robot_challenges',
  'me_autonomous-robot_img_3513',
  'me_autonomous-robot_img_3522',
  'me_autonomous-robot_fire_slow',
  'cs_steno_pcb',
  'cs_steno_fully_assembled',
  'cs_taillights_render',
].map((name) => img(`hero/${name}.jpg`));
