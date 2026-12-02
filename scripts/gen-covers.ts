/* Génération des créatifs visuels des masterclass — 52 couvertures + 2 bannières de voie.
 * Deux identités visuelles : voie musulmane (nuit, émeraude, or, arabesques)
 * et voie universelle (aube, ambre, terracotta, nature). Aucun texte ni visage.
 * Skip des fichiers existants, 3 tentatives, pool de 4 workers. */
import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";
import path from "path";

const OUT_DIR = path.join(process.cwd(), "public", "images", "mc");
fs.mkdirSync(OUT_DIR, { recursive: true });

const MUS =
  ", deep midnight blue and emerald green night palette, warm golden light accents, subtle Islamic geometric arabesque patterns, sacred serene contemplative atmosphere, painterly digital illustration, high quality, detailed, no text, no letters, no words, no faces, no people";
const UNI =
  ", warm dawn light, amber terracotta and soft sage palette, serene minimalist contemplative atmosphere, painterly digital illustration, high quality, detailed, no text, no letters, no words, no faces, no people";

type Item = { slug: string; prompt: string; size: string };

const ITEMS: Item[] = [
  // ─── Bannières de section ───────────────────────────────────────
  {
    slug: "hero-musulman",
    size: "1152x864",
    prompt:
      "Serene crescent moon over a distant mosque silhouette on calm water, golden geometric star patterns woven into a deep midnight blue night sky, warm lantern glow on the horizon" +
      MUS,
  },
  {
    slug: "hero-universel",
    size: "1152x864",
    prompt:
      "First golden light of dawn touching misty rolling hills and a calm lake, open sky filling with soft amber clouds, sense of beginning and openness" +
      UNI,
  },

  // ─── Voie musulmane (26 couvertures) ────────────────────────────
  { slug: "mc-anxiete-presence-apaisante", size: "1152x864", prompt: "A single golden lantern floating on calm dark water under a starry night, gentle ripples spreading" + MUS },
  { slug: "mc-tristesse-aube-apres-nuit", size: "1152x864", prompt: "First light of dawn breaking over distant minaret silhouettes, deep blue night fading into warm gold" + MUS },
  { slug: "mc-colere-miroir-relationnel", size: "1152x864", prompt: "Glowing embers slowly cooling into soft warm fire beside a still mirror of water" + MUS },
  { slug: "mc-culpabilite-tawba-trois-actes", size: "1152x864", prompt: "Three open doors along an old stone corridor, each letting golden light spill across the floor" + MUS },
  { slug: "mc-deuil-mer-de-l-ame", size: "1152x864", prompt: "A small wooden boat on a vast quiet sea under a compassionate full moon, gentle waves" + MUS },
  { slug: "mc-estime-miroir-interieur", size: "1152x864", prompt: "An ornate golden mirror reflecting warm light into a dim quiet room, geometric frame" + MUS },
  { slug: "mc-burnout-rallumer-la-flamme", size: "1152x864", prompt: "An ancient brass oil lamp being rekindled with a bright warm flame in the dark" + MUS },
  { slug: "mc-dhikr-du-coeur-methode", size: "1152x864", prompt: "Majestic mosque arches with rays of golden light and floating geometric star patterns" + MUS },
  { slug: "mc-qiyam-batir-ses-nuits", size: "1152x864", prompt: "Starry night sky over desert dunes, a single lit window glowing warmly on a distant home" + MUS },
  { slug: "mc-tawakkul-lacher-prise", size: "1152x864", prompt: "A bird gliding freely above open desert landscape at sunset, wide welcoming sky" + MUS },
  { slug: "mc-habitudes-baraka-40-jours", size: "1152x864", prompt: "A small seedling growing through a winding path of forty stones toward golden morning light" + MUS },
  { slug: "mc-ramadan-preparer-son-coeur", size: "1152x864", prompt: "Crescent moon over old city rooftops lit by many warm lanterns at dusk" + MUS },
  { slug: "mc-reussir-sans-se-perdre", size: "1152x864", prompt: "A mountain path winding upward with steady lanterns marking each step, stars above" + MUS },
  { slug: "mc-tawakkul-au-travail", size: "1152x864", prompt: "An anchor resting on a calm seabed seen from above, sunlight rays reaching through clear water" + MUS },
  { slug: "mc-burnout-travail-energie-baraka", size: "1152x864", prompt: "A quiet workshop shelf of glowing oil lamps where one dim lamp is being tended back to light" + MUS },
  { slug: "mc-leadership-du-coeur", size: "1152x864", prompt: "A shepherd's wooden crook resting against an old tree overlooking a valley with a flock of birds" + MUS },
  { slug: "mc-rizq-provision-et-confiance", size: "1152x864", prompt: "An ornate arabesque bowl overflowing with golden grain and ripe fruit in warm light" + MUS },
  { slug: "mc-decisions-et-silence", size: "1152x864", prompt: "A quiet stone courtyard where two paths open softly, morning mist and one lantern" + MUS },
  { slug: "mc-elever-un-enfant-serein", size: "1152x864", prompt: "A young sapling sheltered beside a large old tree in golden afternoon light, garden courtyard" + MUS },
  { slug: "mc-couple-et-baraka", size: "1152x864", prompt: "Two olive trees with intertwined branches rooted together at golden hour" + MUS },
  { slug: "mc-khushu-priere-vivante", size: "1152x864", prompt: "An ornate prayer rug on a wooden floor with a single beam of golden light from a window, quiet room" + MUS },
  { slug: "mc-pardon-liberation-du-coeur", size: "1152x864", prompt: "White doves rising from an open golden gate into warm evening light" + MUS },
  { slug: "mc-ecrans-presence-numerique", size: "1152x864", prompt: "A glowing glass sphere left on a windowsill while dawn light floods a quiet room with plants" + MUS },
  { slug: "mc-dormir-en-paix-nuit-apaisee", size: "1152x864", prompt: "Crescent moon seen through an arched window above soft folded bedding, deep calm night" + MUS },
  { slug: "mc-parler-en-public-baraka", size: "1152x864", prompt: "An antique carved wooden podium under a warm spotlight, gentle sound ripples in the air" + MUS },
  { slug: "mc-jeunes-focus-et-baraka", size: "1152x864", prompt: "A young flexible tree bending in the wind yet growing toward golden light, an open book at its roots" + MUS },

  // ─── Voie universelle (26 couvertures) ──────────────────────────
  { slug: "mc-silence-et-presence-initiation", size: "1152x864", prompt: "An empty stone bench under a large old tree, soft morning mist in a quiet clearing" + UNI },
  { slug: "mc-stress-au-travail-sakina", size: "1152x864", prompt: "A calm organized desk by a large window with green plants, soft morning light, peaceful workspace" + UNI },
  { slug: "mc-sommeil-retrouver-la-nuit", size: "1152x864", prompt: "A cozy bedroom window opening onto a deep blue starry night, warm blanket folded on the bed" + UNI },
  { slug: "mc-anxiete-apaisee-respirer-nommer", size: "1152x864", prompt: "Gentle waves rhythmically rolling onto a calm sandy shore, wide open sky, steady breathing rhythm" + UNI },
  { slug: "mc-etudiants-focus-et-sens", size: "1152x864", prompt: "A brass compass resting on open books at sunrise over green hills, sense of direction" + UNI },
  { slug: "mc-tristesse-retrouver-la-lumiere", size: "1152x864", prompt: "Sun rays breaking through heavy clouds over a quiet valley, hope emerging from grey sky" + UNI },
  { slug: "mc-colere-apaiser-le-feu", size: "1152x864", prompt: "A bonfire slowly settling into warm glowing embers at dusk, calm meadow around" + UNI },
  { slug: "mc-culpabilite-auto-compassion", size: "1152x864", prompt: "A small green shoot growing through cracked dry earth, soft rain beginning to fall" + UNI },
  { slug: "mc-deuil-traverser-la-perte", size: "1152x864", prompt: "A single white flower floating on a still lake at sunset, quiet and tender atmosphere" + UNI },
  { slug: "mc-estime-de-soi-solide", size: "1152x864", prompt: "A sturdy lighthouse standing firm on its rock amid gentle waves at dawn" + UNI },
  { slug: "mc-burnout-recuperer-l-energie", size: "1152x864", prompt: "A warm wooden cabin in a snowy forest with soft light in the windows, shelter and rest" + UNI },
  { slug: "mc-meditation-construire-sa-pratique", size: "1152x864", prompt: "Concentric ripples expanding on a still mountain lake at sunrise, perfect calm" + UNI },
  { slug: "mc-rituel-matin-soir-ancrage", size: "1152x864", prompt: "A steaming cup of tea on a wooden porch overlooking sunrise hills, quiet ritual moment" + UNI },
  { slug: "mc-lacher-prise-art-d-accepter", size: "1152x864", prompt: "Autumn leaves released over a flowing river, carried gently by the current" + UNI },
  { slug: "mc-habitudes-40-jours", size: "1152x864", prompt: "A winding footpath of forty small cairn stones leading up a green hill toward the sun" + UNI },
  { slug: "mc-pardon-se-liberer", size: "1152x864", prompt: "Two birds flying free together from an open birdcage in golden evening light" + UNI },
  { slug: "mc-ecrans-sans-esclavage", size: "1152x864", prompt: "A closed laptop resting on moss in a forest clearing, sunrise light and a few butterflies" + UNI },
  { slug: "mc-parler-en-public-presence", size: "1152x864", prompt: "A microphone on a wooden stage under a warm spotlight, elegant curtains, quiet anticipation" + UNI },
  { slug: "mc-reussite-equilibre-ambition", size: "1152x864", prompt: "Balanced stone stacks on a cliff edge at sunset over the sea, poise and steadiness" + UNI },
  { slug: "mc-confiance-assertivite-travail", size: "1152x864", prompt: "A clear trail of footprints in fresh sand walking toward an open bright horizon" + UNI },
  { slug: "mc-energie-pro-prevenir-burnout", size: "1152x864", prompt: "A steady flame burning calmly inside a modern glass lantern on a wooden desk" + UNI },
  { slug: "mc-leadership-conscient", size: "1152x864", prompt: "A compass needle pointing north on a mountain summit at dawn, clear open path ahead" + UNI },
  { slug: "mc-abondance-mental-argent", size: "1152x864", prompt: "An orchard heavy with ripe fruit in warm sunlight, generous abundance of nature" + UNI },
  { slug: "mc-decider-clarte-mentale", size: "1152x864", prompt: "Two diverging forest paths in clear morning light among tall trees, crisp decision moment" + UNI },
  { slug: "mc-parent-serenite-education", size: "1152x864", prompt: "A large sheltering oak tree with young saplings growing at its base in soft light" + UNI },
  { slug: "mc-couple-connexion-profonde", size: "1152x864", prompt: "Two wooden chairs facing each other on a terrace overlooking a sunset sea" + UNI },
];

async function generateOne(zai: Awaited<ReturnType<typeof ZAI.create>>, item: Item): Promise<string> {
  const outPath = path.join(OUT_DIR, `${item.slug}.png`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 10000) {
    return `SKIP ${item.slug}`;
  }
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const res = await zai.images.generations.create({ prompt: item.prompt, size: item.size });
      const b64 = res?.data?.[0]?.base64;
      if (!b64) throw new Error("réponse vide");
      const buf = Buffer.from(b64, "base64");
      if (buf.length < 10000) throw new Error(`image trop petite (${buf.length}o)`);
      fs.writeFileSync(outPath, buf);
      return `OK   ${item.slug} (${Math.round(buf.length / 1024)} Ko, essai ${attempt})`;
    } catch (e) {
      console.error(`ERR  ${item.slug} essai ${attempt}: ${(e as Error).message}`);
      if (attempt < 5) await new Promise((r) => setTimeout(r, 6000 * attempt));
    }
  }
  return `FAIL ${item.slug}`;
}

async function main() {
  const zai = await ZAI.create();
  const queue = [...ITEMS];
  let done = 0;
  const results: string[] = [];
  async function worker(id: number) {
    while (queue.length > 0) {
      const item = queue.shift();
      if (!item) break;
      await new Promise((r) => setTimeout(r, 1200));
      const line = await generateOne(zai, item);
      results.push(line);
      console.log(`[w${id}] ${++done}/${ITEMS.length} ${line}`);
    }
  }
  await Promise.all([worker(1), worker(2)]);
  const ok = results.filter((r) => r.startsWith("OK") || r.startsWith("SKIP")).length;
  console.log(`\nTERMINÉ : ${ok}/${ITEMS.length} visuels générés dans ${OUT_DIR}`);
  const fails = results.filter((r) => r.startsWith("FAIL"));
  if (fails.length) {
    console.log("ÉCHECS :", fails.join(" | "));
    process.exitCode = 1;
  }
}

main();
