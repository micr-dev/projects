import manifest from "../public/images/repo-thumbnails/responsive-manifest.json";

const placeholderImages = [
  "/images/oct25Coll/skiperpro/shoreel-9.png",
  "/images/oct25Coll/skiperpro/shoreel-8.png",
  "/images/oct25Coll/skiperpro/shoreel-4.png",
  "/images/oct25Coll/skiperpro/shoreel-5.png",
];

const repoImages: Record<string, string> = {
  "colab-share": "colab-share.webp",
  "clept": "clept.webp",
  "ekorre": "ekorre.webp",
  "iphone-look": "iphone-look.webp",
  "turing-eyes": "turing-eyes.webp",
  "minecut-resolve": "minecut-resolve.webp",
  "sheepit-cli": "sheepit-cli.webp",
  "geekhack-cli": "geekhack-cli.webp",
  quotanerf: "quotanerf.webp",
  reacted: "reacted.webp",
  "enquadre": "enquadre.webp",
  "openvector": "openvector.webp",
  "cllm": "cllm.webp",
  "ableton-cli": "ableton-cli.webp",
  "skills": "skills.webp",
  "m-d/about": "about.webp",
  "m-d/ai": "ai.webp",
  "aesthetics-judge": "aesthetics-judge.webp",
  akron: "akron.webp",
  "akron-website": "akron-website.png",
  altman: "altman.webp",
  ancla: "ancla.webp",
  "akron-discord": "akron-discord.webp",
  anonQ: "anonQ.webp",
  amigazo: "amigazo.webp",
  "anydesk-legacy-bin": "anydesk-legacy-bin.webp",
  archie: "archie.webp",
  "ms26/bansho": "bansho.webp",
  "bdss-website": "bdss-club-website.webp",
  "m-d/blog": "blog.webp",
  bettersaves: "bettersaves.webp",
  boilify: "bolify.webp",
  "calendar-peek-extension": "calendar-peek-extension.webp",
  "camofox-mcp": "camofox-mcp.webp",
  "catbox-mcp": "catbox-mcp.webp",
  "Celeste-SkinMod": "Celeste-QuartzSkin.webp",
  "cat-monitor": "cat-monitor.webp",
  chalcopyrite: "chalcopyrite.webp",
  "chatgpt-webui-mcp": "chatgpt-webui-mcp.webp",
  cinco: "cinco.webp",
  "codex-live-voice": "codex-live-voice.webp",
  canonfig: "canonfig.webp",
  "crabbox-template-boxes": "crabbox-template-boxes.webp",
  "claude-skills": "claude-skills.webp",
  "grill-with-facts": "grill-with-facts.webp",
  "ms26/delvn": "delvn.webp",
  "dialogue-textbox": "dialogue-textbox.webp",
  "discord-self-mcp": "discord-self-mcp.webp",
  gitbanana: "gitbanana.webp",
  "github-open-counts-script": "github-open-counts-script.webp",
  "gitquarry-mcp": "gitquarry-mcp.webp",
  DXFtoIRL: "DXFtoIRL.webp",
  "elevenlabs-cli": "elevenlabs-cli.webp",
  "elevenlabs-webui": "elevenlabs-webui.webp",
  galleton: "galleton.webp",
  glob: "glob.webp",
  gitquarry: "gitquarry.webp",
  "glm-quota-widget": "glm-quota-widget.webp",
  "goofish-watcher": "goofish-watcher.webp",
  "gsap-skills": "gsap-skills.webp",
  "hermes-nightshift": "hermes-nightshift.webp",
  "handy-codex": "handy-codex.webp",
  "hermes-dayshift": "hermes-dayshift.webp",
  "ms26/indagine": "indagine.webp",
  "ms26/jarspect": "jarspect.webp",
  "kagi-cli": "kagi-cli.webp",
  "kagi-mcp": "kagi-cli.webp",
  "omp-kagi-cli": "omp-kagi-cli.webp",
  "omp-multi-codex": "omp-multi-codex.webp",
  "kefine-website": "kefine-website.webp",
  "keyflare-qmk-tool": "keyflare-qmk-tool.webp",
  "keygen-bench": "keygen-bench.webp",
  "xianyu-cli": "xianyu-cli.webp",
  "vinted-cli": "vinted-cli.webp",
  "reddit-cli": "reddit-cli.webp",
  cloudssh: "cloudssh.webp",
  tabmap: "tabmap.webp",
  logos: "logos.webp",
  lsops: "lsops.png",
  "m-d/micr.dev": "micr.dev.webp",
  "m-d/microkeebs": "microkeebs.webp",
  mullgate: "mullgate.webp",
  "md2pkt": "md2pkt.webp",
  "minecraft-server-skill": "minecraft-server-skill.webp",
  micromail: "micromail.webp",
  "mic-hotkey-remapper": "mic-hotkey-remapper.webp",
  moji: "moji.webp",
  nagrom: "nagrom.webp",
  "namecheap-mcp": "namecheap-mcp.webp",
  "ollama-quota-bench": "ollama-quota-bench.webp",
  onairo: "onairo.webp",
  "old-f3": "old-f3.png",
  "opencode-studio": "opencode-studio.webp",
  "pangram-cli": "pangram-cli.webp",
  "perplexity-mcp": "perplexity-mcp.webp",
  protoncode: "protoncode.webp",
  raft: "raft.webp",
  "ravenbin-cli": "ravenbin-upload.webp",
  "remind-me-later": "remind-me-later.webp",
  "m-d/quarzite": "quarzite.webp",
  "ms26/repatrol": "repatrol.webp",
  "rental-search": "rental-search.webp",
  "rosario": "rosario.webp",
  revisor: "revisor.webp",
  "RPi4toNAS-Guide": "RPi4toNAS-Guide.webp",
  scudo: "scudo.webp",
  "semrush-cli": "semrush-cli.webp",
  "simple-pool": "simple-pool.webp",
  "seedance-skills": "seedance-skills.webp",
  "tailor-coderabbit-config": "tailor-coderabbit-config.webp",
  "ui-unslop": "ui-unslop.webp",
  sincronizado: "sincronizado.webp",
  solecist: "solecist.webp",
  SpainGPT: "SpainGPT.webp",
  "ms26/spikehound": "spikehound.webp",
  squircle: "squircle.webp",
  syntaxis: "syntaxis.webp",
  "supabase-keepalive": "supabase-keepalive.webp",
  "suno-api-cli": "suno-api-cli.webp",
  "t3-chat-zipper": "t3-chat-zipper.webp",
  traccia: "traccia.webp",
  tailstick: "tailstick.webp",
  "telnyx-voice-agent": "telnyx-voice-agent.webp",
  "m-d/thinko": "thinko.webp",
  "m-d/tokens": "tokens.webp",
  "topre-ec-archive": "topre-ec-archive.webp",
  tuneport: "tuneport.webp",
  tupac: "tupac.webp",
  tuireel: "tuireel.webp",
  UndyingTerminal: "UndyingTerminal.webp",
  "upstash-keepalive": "upstash-keepalive.webp",
  vapora: "vapora.webp",
  veskforge: "veskforge.webp",
  veyoff: "veyoff.webp",
  vss: "vss.webp",
  "wallapop-cli": "wallapop-cli.webp",
  "waa-desktop-24": "waa-desktop-24.webp",
  waterWAV: "waterWAV.webp",
  YAWN60: "YAWN60.webp",
  "tgr03-prototype-plate": "tgr03-prototype-plate.webp",
};

const WIDTHS = [300, 1000, 2000] as const;

// manifest maps "akron" -> [300, 1000, 2000]; images narrower than 1000px omit 1000.
type Manifest = Record<string, number[]>;
const responsiveManifest: Manifest = manifest;

function getImagePath(filename: string) {
  return encodeURI(`/images/repo-thumbnails/${filename}`);
}

function getResponsivePath(filename: string, width: number) {
  const base = filename.replace(/\.\w+$/, "");
  return encodeURI(`/images/repo-thumbnails/responsive/${base}-${width}w.webp`);
}

function widthsForFilename(filename: string): readonly number[] {
  const base = filename.replace(/\.\w+$/, "");
  return responsiveManifest[base] ?? WIDTHS;
}

function getSrcSet(pathOrFilename: string) {
  const filename = pathOrFilename.split("/").pop() ?? pathOrFilename;
  return widthsForFilename(filename)
    .map((width) => `${getResponsivePath(filename, width)} ${width}w`)
    .join(", ");
}

/** Returns all responsive URLs for a repo thumbnail, used for preloading / load tracking. */
export function getRepoImageResponsiveUrls(title: string, index: number) {
  const filename = repoImages[title];
  const pathOrFilename = filename
    ? filename
    : placeholderImages[index % placeholderImages.length];
  const realFilename = pathOrFilename.split("/").pop() ?? pathOrFilename;
  return widthsForFilename(realFilename).map((width) =>
    getResponsivePath(realFilename, width),
  );
}

/** Returns unique thumbnail URLs grouped from 300w preview tier to full-quality images. */
export function getRepoImagePreloadTiers(titles: readonly string[]) {
  const previewTier = new Set<string>();
  const fullTier = new Set<string>();

  titles.forEach((title, index) => {
    const previewUrl = getRepoImageResponsiveUrls(title, index)[0];
    const fullUrl = getRepoImage(title, index);

    if (previewUrl) {
      previewTier.add(previewUrl);
    }
    if (fullUrl && fullUrl !== previewUrl) {
      fullTier.add(fullUrl);
    }
  });

  return [[...previewTier], [...fullTier]];
}

export function getRepoImage(title: string, index: number) {
  const filename = repoImages[title];

  return filename
    ? getImagePath(filename)
    : placeholderImages[index % placeholderImages.length];
}

export function getRepoImageSrcSet(title: string, index: number) {
  const filename = repoImages[title];

  return filename
    ? getSrcSet(filename)
    : getSrcSet(placeholderImages[index % placeholderImages.length]);
}

/**
 * Returns the LQIP (20px-wide pixelated PNG) for a repo thumbnail.
 * Used as a background-image placeholder that renders with image-rendering: pixelated.
 */
export function getRepoLqip(title: string, index: number) {
  const filename = repoImages[title];

  if (!filename) {
    const placeholder = placeholderImages[index % placeholderImages.length];
    const base = placeholder.split("/").pop()!.replace(/\.\w+$/, "");
    return encodeURI(`/images/oct25Coll/skiperpro/${base}-lqip.png`);
  }

  const base = filename.replace(/\.\w+$/, "");
  return encodeURI(`/images/repo-thumbnails/lqip/${base}-lqip.png`);
}

/** Responsive image sizes for the preview + detail thumbnails. */
export function getRepoImageSizes() {
  return "(max-width: 607px) calc(100vw - 32px), 576px";
}
