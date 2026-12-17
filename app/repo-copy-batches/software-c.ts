import type { RepoDescription } from "../repo-description-types";

export const softwareBatchC = {
  quotanerf: {
    paragraphs: [
      "quotanerf tracks how much work one percent of an AI coding plan quota buys over time.",
      "Its public charts compare Codex, Claude Code, and Antigravity usage using reports from an opt-in CLI.",
      "The collector shares usage statistics without uploading prompts, code, file names, or credentials.",
    ],
    languages: ["TypeScript", "Go", "JavaScript", "CSS", "Python", "HTML"],
  },
  reacted: {
    paragraphs: [
      "Reacted is a bilingual site exploring how people on X responded to the use of AI in games.",
      "It groups collected posts by stance and argument, with filters and visual summaries for each study.",
      "The site explains its collection and labelling methods, privacy choices, and limits alongside the data.",
    ],
    languages: ["JavaScript", "CSS", "HTML"],
  },
  "enquadre": {
    paragraphs: [
      "enquadre is an offline-first screenshot tool for Windows, macOS, and Linux.",
      "Capture regions or windows, annotate images, redact details, and copy text with OCR.",
      "A native tray and separate Rust-based editor keep the capture workflow small and responsive.",
    ],
    languages: ["Rust", "C", "TypeScript", "JavaScript", "CSS", "HTML", "Swift", "Python", "Shell", "PowerShell", "NSIS", "MDX"],
  },
  "openvector": {
    paragraphs: [
      "openvector converts raster images into editable vectors on your device.",
      "Use its browser editor, desktop app, CLI, or Node.js library to trace images and export vector formats.",
      "A shared Rust engine powers automatic tracing, palette controls, segmentation editing, and background removal.",
    ],
    languages: ["Rust", "C", "TypeScript", "JavaScript", "CSS", "HTML", "Python", "Shell", "PowerShell", "NSIS"],
  },
  "cllm": {
    paragraphs: [
      "cllm runs open-weight models on Colab or Kaggle GPUs through a local API endpoint.",
      "It provides OpenAI- and Anthropic-compatible interfaces for coding tools, with a panel for models and runtime settings.",
      "This fork of kllm adds a Colab runtime and GPU selection; the upstream project supplies the relay, Kaggle integration, and panel.",
    ],
    languages: ["Python", "JavaScript", "HTML", "CSS", "Jinja", "Shell", "PowerShell", "Batchfile"],
  },
  "ableton-cli": {
    paragraphs: [
      "ableton-cli controls an open Ableton Live Set from a terminal.",
      "It can inspect sessions, create tracks and clips, edit notes, and control playback through a Live Remote Script.",
      "The Python CLI is a fork of Ableton MCP and communicates directly with the script without requiring an MCP server.",
    ],
    languages: ["Python"],
  },
  "elevenlabs-cli": {
    paragraphs: [
      "ElevenLabs CLI brings the ElevenLabs web app's audio tools to the terminal using an imported browser session.",
      "It can browse voices, generate speech and dialogue, create sound effects, and download audio without a developer API key.",
      "The Go CLI uses Galleton to manage the session, streams audio to a file or stdout, and returns JSON by default for scripts and agents.",
    ],
    languages: ["Go", "TypeScript", "JavaScript", "MDX", "CSS", "Makefile"],
  },
  "calendar-peek-extension": {
    paragraphs: [
      "Calendar Peek is a Chromium extension that checks a coworker's Google Calendar availability from Google Workspace profile cards or Slack's browser app.",
      "Calendar lookups normally mean copying an email address and searching manually, so the extension keeps the useful path one click away while respecting Google's sharing permissions and Slack's visible profile data.",
      "It uses Manifest V3 content scripts, Google's native people search, a Slack availability popup backed by the read-only Calendar API, short-lived local state, and optional OAuth for Slack checks.",
    ],
    languages: ["JavaScript", "CSS", "HTML"],
  },
  "xianyu-cli": {
    paragraphs: [
      "xianyu-cli is an unofficial terminal client for Xianyu (Goofish).",
      "Search listings, inspect items and sellers, and read your account, listings, and favorites.",
      "The Go CLI embeds its session engine and outputs JSON by default for scripts and agents.",
    ],
    languages: ["Go", "Makefile"],
  },
  "vinted-cli": {
    paragraphs: [
      "vinted-cli is an unofficial terminal client for Vinted.",
      "Search the catalogue, watch searches and listings, and message sellers from your account.",
      "The Go CLI imports browser cookies and outputs JSON by default for scripts and agents.",
    ],
    languages: ["Go"],
  },
  "reddit-cli": {
    paragraphs: [
      "reddit-cli is a read-only terminal tool for researching Reddit.",
      "Search communities, read comment threads and explore users through the Reddit API or the Arctic Shift archive.",
      "The Rust CLI stores fetched data in SQLite for offline search and provides JSON output for scripts and agents.",
    ],
    languages: ["Rust", "JavaScript", "Nix", "Shell", "Makefile"],
  },
  cloudssh: {
    paragraphs: [
      "cloudssh provides disposable Codex Cloud virtual machines as SSH workspaces.",
      "Use it as a Sandbox SDK provider or a Raft location to create, connect to and destroy workspaces.",
      "The TypeScript provider uses the workssh helper and supports reconnecting and an optional resume-only keepalive.",
    ],
    languages: ["TypeScript", "Python", "JavaScript"],
  },
  tabmap: {
    paragraphs: [
      "Tabmap is a Chromium extension that groups related tabs using Codex or an OpenAI-compatible model.",
      "Review, rename and edit groups before applying them, then classify new tabs without reprocessing the ones already checked.",
      "It uses a Manifest V3 side panel and supports an optional Codex connector or an OpenAI-compatible API.",
    ],
    languages: ["TypeScript", "CSS", "HTML"],
  },
  logos: {
    paragraphs: [
      "Logo Archive is a browsable collection of about 7,300 historical trademarks and symbols from two 1973 reference works.",
      "Explore the marks on an infinite fisheye canvas or search the index by firm, business, designer, country and year.",
      "The static site combines a Canvas and WebGL view with digitized catalogue credits and an agent skill for logo design.",
    ],
    languages: ["Python", "HTML", "JavaScript"],
  },
  lsops: {
    paragraphs: [
      "lsops is a Go CLI that catalogues command-line tools available to coding agents. Each entry describes a command and can explain why and when to use it.",
      "It separates the catalogue from availability checks without running commands when listing or detecting tools.",
      "The catalogue is stored as JSON and added to agent context through hooks for Claude Code, Codex, Gemini, Cursor, Copilot, OpenCode and OMP. Project catalogues load only after explicit registration.",
    ],
    languages: ["Go", "Shell", "PowerShell", "Python"],
  },
  squircle: {
    paragraphs: [
      "Squircle is a Next.js app that lets you drop images or GIFs, tune corner radius, shadows, outlines, and export transparent-corner files without sending anything to a server.",
      "Online corner tools either break quality or force you back into another editor, so this version keeps every preview and mask inside the browser while letting you dial the final presentation details before export.",
      "The app stays local with Tailwind, Three.js pixel snow, and JSZip batch packaging so exports happen instantly and you never upload source files.",
    ],
    languages: ["TypeScript", "CSS", "JavaScript"],
  },
  syntaxis: {
    paragraphs: [
      "Syntaxis is a closed-source backend for an AI resume builder that ingests GitHub and LinkedIn profiles, generates LaTeX resumes via AI, and compiles them to PDF.",
      "Most resume tools lock you into rigid templates and offer no data import, so the backend ingests real profiles and feeds structured data into AI-driven LaTeX generation across multiple industry templates.",
      "Built on Hono with Drizzle ORM on PostgreSQL, it routes AI generation through DeepSeek with OpenAI fallback, compiles LaTeX server-side, manages credits and subscriptions via Polar and Stripe, and supports 10 languages with localized prompts.",
    ],
    languages: ["TypeScript", "TeX", "Dockerfile"],
  },
  "supabase-keepalive": {
    paragraphs: [
      "Supabase-keepalive is a Python script that repeatedly calls a lightweight RPC on your Supabase database to keep the free tier from pausing.",
      "Supabase pauses free projects after a week of inactivity and regular ping commands do not count as real work, so this script fires a real function instead of relying on idle traffic.",
      "It hits the `ping` function over REST via `requests` so each run performs database work that resets the inactivity timer.",
    ],
    languages: ["Python"],
  },
  "suno-api-cli": {
    paragraphs: [
      "suno-api-cli is an unofficial Node.js command-line client for generating and managing music through a local Suno API backend.",
      "It configures a browser session, checks account credits, generates tracks, and lists or downloads songs; commands return JSON for scripts and agents.",
      "The CLI runs the backend locally and stores session credentials on the machine; optional 2Captcha solving and song generation can spend balance and Suno credits.",
    ],
    languages: ["TypeScript", "Python", "JavaScript", "CSS"],
  },
  "t3-chat-zipper": {
    paragraphs: [
      "t3-chat-zipper is a userscript that drops three ZIP-export buttons into t3.chat and automatically gathers code fences into downloadable archives.",
      "Saving snippets from T3 conversations normally requires copying messages one at a time because the chat API has no batch export flow.",
      "The script watches clipboard copies, the last message, or a span of recent messages, infers filenames from fences, and pipes everything through a ZIP writer that matches T3's styling.",
    ],
    languages: ["JavaScript"],
  },
  traccia: {
    paragraphs: [
      "Traccia turns personal archives into a self-explaining skill graph that tracks where a skill came from, how deep it is, how current it is, and how central it is to the broader archive.",
      "Most archive tools store material well but cannot tell the skill story, while profile tools compress everything into a pitch, flatten uncertainty, and discard the evidence trail needed to verify claims later.",
      "The Python CLI ingests mixed sources through specific adapters for Google Takeout, Twitter, Reddit, and Meta exports, with local PDF and DOCX normalization via marker and docling and optional OCR backends.",
    ],
    languages: ["Python", "JavaScript"],
  },
  tailstick: {
    paragraphs: [
      "Tailstick ships as a USB-launched Tailscale enrollment CLI and GUI that lets operators enroll field machines, issue bounded leases, and control cleanup without building a backend.",
      "Field onboarding should not require ad hoc scripts that scatter secrets and state, and this tool keeps the operator flow simple while tying leases to the same command surface.",
      "The binaries read a JSON config, support session, timed, and permanent lease modes, and drop a scheduled agent that cleans leases when the USB or timer says so.",
    ],
    languages: ["Go", "HTML", "PowerShell", "Shell"],
  },
  tuneport: {
    paragraphs: [
      "Tuneport is a browser extension that detects the YouTube or SoundCloud track you are watching, matches it against Spotify, adds it to a playlist, and downloads high-quality copies in parallel.",
      "Spotify forbids adding local files programmatically, so syncing discovery streams required bridging matching metadata with local downloads and playlist adds.",
      "The extension fuzzily matches titles, downloads lossless sources via Lucida and yt-dlp, and optionally hands files to a Spicetify bridge so local files can land in playlists without manual juggling.",
    ],
    languages: ["TypeScript", "JavaScript", "HTML", "CSS"],
  },
  tupac: {
    paragraphs: [
      "Tupac is a Discord bot that spins up full project structures, including channels, roles, templates, and task threads, for every new production team.",
      "Managing dozens of categories, acronymed roles, and approval workflows in a busy guild slows down creative teams if everything is manual.",
      "The bot runs wizard commands, syncs templates, auto-assigns project roles, and wires in question threads so projects stay organized without repetitive copy and paste.",
    ],
    languages: ["Python", "Dockerfile"],
  },
  tuireel: {
    paragraphs: [
      "Tuireel is a proof of concept for recording scripted terminal sessions as video.",
      "It describes terminal interactions in configuration, captures frames, and aims to render MP4, WebM, or GIF demos with optional overlays.",
      "The repository currently marks the proof of concept as not working.",
    ],
    languages: ["TypeScript", "JavaScript"],
  },
  UndyingTerminal: {
    paragraphs: [
      "UndyingTerminal is a reconnectable secure remote shell for Windows that keeps sessions alive across disconnects and tunnels.",
      "SSH sessions, VPN changes, or lid closures immediately kill the shell state, so recovering that context wastes time whenever the network hiccups.",
      "The server stays alive locally, the client reconnects with replayed output, and jump-host and tunnel helpers keep the session state intact without losing buffers.",
    ],
    languages: ["C++", "TypeScript", "CSS", "CMake"],
  },
  "upstash-keepalive": {
    paragraphs: [
      "Upstash-keepalive is a Python script that performs SET plus EXPIRE operations so your Upstash Redis database sees real activity instead of idle PINGs.",
      "Upstash archives free-tier Redis instances after 14 days without writes, and a PING alone does not count as activity.",
      "The script writes a `upstash-keepalive` key with a 30-day TTL on a schedule or via GitHub Actions so the service never thinks the database is dormant.",
    ],
    languages: ["Python"],
  },
  veskforge: {
    paragraphs: [
      "Veskforge is an unofficial desktop build manager for Vesktop that manages custom Vencord plugin compilation, desktop build validation, and Vesktop configuration without patching installed app files.",
      "Vencord custom plugins are compile-time only and Vesktop loads a pre-built bundle, so the stable workflow requires building a custom Vencord dist and pointing Vesktop at it instead of manually editing source every update.",
      "The Tauri app manages a Vencord checkout, installs enabled plugins from local files, folders, or Git sources into src/userplugins, validates required desktop artifacts before applying, and writes Vesktop's vencordDir setting while preserving unrelated state.",
    ],
    languages: ["Rust", "TypeScript", "CSS", "HTML"],
  },
  vapora: {
    paragraphs: [
      "Vapora explores public Steam friend networks through a desktop app, local browser interface, or CLI.",
      "Scan an account, inspect communities and hubs, compare friend rankings, and browse dated account history.",
      "All three interfaces share the scanner and saved runs, with exports including JSON, Gephi CSV, and Obsidian vaults.",
    ],
    languages: ["Python"],
  },
  veyoff: {
    paragraphs: [
      "Veyoff is an RFB man-in-the-middle proxy that sits between Veyon's proxy and UltraVNC, delivering transparent forwarding in normal mode and framing or hiding when needed.",
      "There are times you need to freeze the view, hide sensitive windows, or show presence outlines without letting the teacher notice anything unusual.",
      "The proxy rewrites framebuffer updates, forces Raw encodings, enforces colored outlines, and restores registry-backed ports so the teacher only sees valid RFB traffic.",
    ],
    languages: ["C++", "Python", "CMake"],
  },
  vss: {
    paragraphs: [
      "VSS is a Fabric client/server mod that streams server-side LOD chunk data to Voxy-compatible clients, letting players on multiplayer servers see distant terrain without exploring locally.",
      "Existing server-side LOD solutions either lag behind the latest Minecraft version, lack live streaming while players move, or don't support on-demand chunk generation for ungenerated terrain.",
      "The mod uses a handshake protocol with per-player bandwidth limits, spiral column scanning, async disk reads, optional chunk generation, and dirty-column broadcast updates to keep LOD data fresh.",
    ],
    languages: ["Java", "Shell"],
  },
  galleton: {
    paragraphs: [
      "Galleton is a session-renewal daemon that lets applications written in different languages make authenticated requests through one local service.",
      "Instead of embedding provider-specific renewal logic in every application, Galleton centralizes supported OAuth and HTTP renewal adapters and persists rotated credentials between restarts.",
      "A Go daemon exposes an authenticated HTTP/JSON API and SDKs for TypeScript, Python, Go, and Rust, with AES-GCM-encrypted storage, rotation checkpoints, and managed requests.",
    ],
    languages: ["Go", "Python", "Rust", "TypeScript", "JavaScript", "Shell", "PowerShell", "Makefile"],
  },
  "waa-desktop-24": {
    paragraphs: [
      "WAA Desktop-24 is a compact, browser-free suite of 24 normal-difficulty desktop tasks for evaluating computer-use agents inside Windows Agent Arena.",
      "Running the full upstream benchmark is costly and includes browser tasks, while smaller ad hoc subsets are hard to reproduce or compare, so this package fixes a documented desktop-only selection.",
      "The Python toolkit pins every task to an upstream commit, installs the manifest into an existing WAA checkout, validates task files and checksums, launches runs through Linux/WSL or PowerShell, and summarizes scores and costs.",
    ],
    languages: ["Python", "Shell", "PowerShell", "Makefile"],
  },
  waterWAV: {
    paragraphs: [
      "WaterWAV is a Python script that embeds an image into an audio file's spectrogram via STFT so the watermark appears when you load it into a spectrogram viewer.",
      "WaterWAV makes the Aphex Twin-style spectrogram trick usable without forcing you to build the signal-processing workflow from scratch.",
      "The tool flips the mask, attenuates frequencies between 200 Hz and 10,700 Hz, and outputs a new WAV plus comparison plots so you can inspect the hidden image.",
    ],
    languages: ["Python"],
  },
  "ravenbin-cli": {
    paragraphs: [
      "ravenbin-cli is a Python command-line client that uploads files to Raven Bin and downloads them from complete share URLs.",
      "It provides short-lived file sharing without asking users to manage encryption or expose a local file server.",
      "It runs Raven's web client in headless Chromium through Playwright, supports configurable upload expiry and download overwrite protection, and stages uploads under the user's home directory for sandbox compatibility.",
    ],
    languages: ["Python"],
  },
  "rental-search": {
    paragraphs: [
      "Rental-search is a local CLI that captures rental listings from Spanish property portals, feeds photos and text to a vision-capable LLM, and produces evidence-backed JSON evaluations against a configurable criteria set.",
      "Manual rental browsing leaves you re-reading the same listings and forgetting which flats failed which requirements, while existing portals offer no structured filtering for the kind of hard constraints that actually matter.",
      "Built in TypeScript with Bun, it clones a pinned property-scraper via Playwright for listing extraction, validates every LLM analysis against a Zod schema, and supports both Codex and OpenAI providers for multimodal photo evaluation.",
    ],
    languages: ["TypeScript"],
  },
  "remind-me-later": {
    paragraphs: [
      "remind me later is a BetterDiscord plugin that brings private, local message reminders to Discord so you can return to a message when it is due.",
      "Discord has no built-in way to bring a message back at a useful time, while bots and fake pings add network access, server clutter, or account-level state to a task that should stay personal.",
      "The standalone JavaScript plugin stores account-scoped records through BdApi.Data, adds context-menu scheduling and a searchable inbox, and supports local alerts, snoozing, desktop notifications, and a chime with no runtime dependencies or network requests.",
    ],
    languages: ["JavaScript", "Python", "HTML"],
  },
  "github-open-counts-script": {
    paragraphs: [
      "GitHub Open Counts Script is a Tampermonkey userscript that adds open issue and pull request counts to GitHub repository cards so you can see repository activity at a glance.",
      "GitHub shows repository cards with stars and forks but does not surface current issue or pull request load, while a server-side dashboard would add needless setup and network state for a small personal browser enhancement.",
      "The standalone JavaScript userscript watches dynamic GitHub pages with MutationObserver, fetches public counts from the GitHub API with bounded concurrency and caching, and supports optional local tokens for private repositories through the userscript manager menu.",
    ],
    languages: ["JavaScript"],
  },
  revisor: {
    paragraphs: [
      "Revisor is a CLI that clones GitHub pull requests and issues into temporary workspaces, runs codex with bundled workflows, and then reports, patches, or opens a pull request depending on the command.",
      "Reviewing, debugging, and fixing PRs and issues normally requires cloning repos locally, installing dependencies, and cleaning up afterwards, while agents need deterministic JSON output and non-interactive flags.",
      "The tool is written in Go with a cross-platform npm launcher, uses gh for GitHub metadata and codex as the execution engine with review, debug, and fix workflows bundled in the binary.",
    ],
    languages: ["Go", "JavaScript"],
  },
  "telnyx-voice-agent": {
    paragraphs: [
      "Telnyx Voice Agent is a partially working outbound calling experiment with live operator approvals.",
      "It places calls through Telnyx and forwards sensitive decisions to an operator through push notifications.",
      "The Python service handles webhooks, call records, transcripts, and recordings; the repository describes the project as semi-working.",
    ],
    languages: ["Python", "Dockerfile"],
  },
  "codex-live-voice": {
    paragraphs: [
      "Codex Live Voice adds two-way realtime voice to web apps through a local Codex CLI login, without requiring a separate API key for the voice session.",
      "Hosted voice APIs often require separate credentials and move session handling outside the app owner's machine, while this broker reuses the signed-in Codex account and keeps browser audio on a direct WebRTC connection.",
      "A Python broker negotiates SDP through `codex app-server`, exposes optional FastAPI routes, and pairs with a build-free JavaScript client for transcripts, interruption, usage, and delegation.",
    ],
    languages: ["Python", "JavaScript", "Shell"],
  },
  "rosario": {
    paragraphs: [
      "Rosario is a voice receptionist for clinics that handles phone and browser calls in the caller’s language. It identifies patients, searches availability, and books, reschedules or cancels appointments.",
      "A React console lets staff review call recordings, transcripts, tool decisions and a shared appointment calendar. Patient records and confirmed changes persist between calls.",
      "Built for the HackSpain Prosper track with a Python and FastAPI backend, Pipecat voice pipelines, GPT-Live and a React frontend. The single-host demo stores clinic records in SQLite.",
    ],
    languages: ["Python", "TypeScript", "CSS", "HTML", "JavaScript", "Shell"],
  },
  "wallapop-cli": {
    paragraphs: [
      "wallapop-cli is a terminal client for searching Wallapop listings, tracking changes to searches, items, and sellers, and managing seller chats from your own account.",
      "The website is the only practical way to use these workflows interactively, while scripts and agents need structured output and a repeatable interface that does not require a browser session for every command.",
      "Written in Go as a static binary, it emits JSON by default, imports browser session cookies, and provides filters, multi-account profiles, event-based watches, notification sinks, and chat commands.",
    ],
    languages: ["Go", "MDX", "TypeScript", "JavaScript", "CSS", "Shell", "Makefile"],
  },
} as const satisfies Record<string, RepoDescription>;
