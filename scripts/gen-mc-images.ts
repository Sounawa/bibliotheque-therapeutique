/**
 * Régénération premium des visuels masterclass — direction artistique par voie et pilier.
 * Voie musulmane : émeraude profonde + or ancien, motifs géométriques islamiques, lumière d'aube.
 * Voie universelle : terracotta/crème/sable, esthétique zen minimale, lumière naturelle.
 * Style commun : photographie éditoriale premium, sans texte, sans visage.
 */
import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";
import path from "path";

const OUT = "/home/z/my-project/public/images/mc";

type Item = { slug: string; scene: string; size: string };

const MUS = "deep emerald green and antique gold color palette, elegant islamic geometric patterns and arches, serene spiritual atmosphere";
const UNI = "warm terracotta, cream and sand color palette, minimal zen aesthetic, gentle and grounding atmosphere";

const STYLE =
  ", premium editorial photography, cinematic soft natural light, shallow depth of field, rich texture detail, high quality, award winning composition, no text, no letters, no watermark, no people";

const ITEMS: Item[] = [
  { slug: "hero-musulman", size: "1344x768", scene: "grand serene mosque courtyard at dawn, elegant arches, reflecting pool, soft golden mist" },
  { slug: "hero-universel", size: "1344x768", scene: "vast calm valley at sunrise, gentle fog, warm golden light over soft hills" },

  { slug: "mc-anxiete-presence-apaisante", size: "1152x864", scene: "still lake at dawn, single lotus flower, thin mist over water, perfect calm" },
  { slug: "mc-tristesse-aube-apres-nuit", size: "1152x864", scene: "first sunrise rays breaking over a dark misty valley, dawn light winning over night" },
  { slug: "mc-colere-miroir-relationnel", size: "1152x864", scene: "calm sea just after the storm, warm embers cooling in a stone lantern" },
  { slug: "mc-culpabilite-tawba-trois-actes", size: "1152x864", scene: "ancient wooden door slightly open with warm light streaming through, stone path leading to it" },
  { slug: "mc-deuil-mer-de-l-ame", size: "1152x864", scene: "vast calm sea at dusk with a single distant sail, deep peaceful sorrow" },
  { slug: "mc-estime-miroir-interieur", size: "1152x864", scene: "ornate golden mirror reflecting soft light in a serene dark green room" },
  { slug: "mc-burnout-rallumer-la-flamme", size: "1152x864", scene: "a single candle flame relit in a dark serene space, warm glow rising" },
  { slug: "mc-dhikr-du-coeur-methode", size: "1152x864", scene: "meditative concentric islamic geometric star pattern carved in dark stone with gold inlay" },
  { slug: "mc-qiyam-batir-ses-nuits", size: "1152x864", scene: "starry night sky over a mosque silhouette, glowing lantern, deep blue and gold" },
  { slug: "mc-tawakkul-lacher-prise", size: "1152x864", scene: "golden autumn leaves falling gently in a serene courtyard with arches" },
  { slug: "mc-habitudes-baraka-40-jours", size: "1152x864", scene: "desert path at dawn with footprints leading to a palm oasis, soft golden light" },
  { slug: "mc-ramadan-preparer-son-coeur", size: "1152x864", scene: "elegant lanterns glowing at twilight under a crescent moon" },
  { slug: "mc-reussir-sans-se-perdre", size: "1152x864", scene: "balanced stones on a refined wooden desk near an arched window with soft light" },
  { slug: "mc-tawakkul-au-travail", size: "1152x864", scene: "calm modern workspace with an arched window, warm morning light, plants" },
  { slug: "mc-burnout-travail-energie-baraka", size: "1152x864", scene: "dying embers rekindling into a gentle flame in a quiet workshop corner" },
  { slug: "mc-leadership-du-coeur", size: "1152x864", scene: "serene courtyard fountain with elegant islamic architecture, water reflecting gold light" },
  { slug: "mc-rizq-provision-et-confiance", size: "1152x864", scene: "abundant date palm with golden fruit in warm light, generous and calm" },
  { slug: "mc-decisions-et-silence", size: "1152x864", scene: "empty stone corridor with a single beam of light, two arches diverging ahead" },
  { slug: "mc-elever-un-enfant-serein", size: "1152x864", scene: "warm cozy home interior at golden hour, wooden toys and plants, soft serenity" },
  { slug: "mc-couple-et-baraka", size: "1152x864", scene: "two cups of tea on a wooden table in warm home light, intimate and peaceful" },
  { slug: "mc-khushu-priere-vivante", size: "1152x864", scene: "mosque interior with prayer rugs and soft light beams through lattice windows" },
  { slug: "mc-pardon-liberation-du-coeur", size: "1152x864", scene: "an ornate key unlocking an ancient door with warm light pouring out" },
  { slug: "mc-ecrans-presence-numerique", size: "1152x864", scene: "smartphone lying face down on a wooden table beside a glowing candle and a book" },
  { slug: "mc-dormir-en-paix-nuit-apaisee", size: "1152x864", scene: "serene bedroom at night, soft moonlight through the window, gentle lantern glow" },
  { slug: "mc-parler-en-public-baraka", size: "1152x864", scene: "elegant wooden lectern in a warm lit hall, single soft spotlight, calm dignity" },
  { slug: "mc-jeunes-focus-et-baraka", size: "1152x864", scene: "study desk with stacked books, warm lamp glow and an open notebook at night" },

  { slug: "mc-silence-et-presence-initiation", size: "1152x864", scene: "zen stone garden in misty morning light, raked sand and smooth stones" },
  { slug: "mc-stress-au-travail-sakina", size: "1152x864", scene: "calm mountain lake with perfect mirror reflection, soft warm morning light" },
  { slug: "mc-sommeil-retrouver-la-nuit", size: "1152x864", scene: "peaceful bedroom with natural linen bedding, soft moonlight, warm dim lamp" },
  { slug: "mc-etudiants-focus-et-sens", size: "1152x864", scene: "library desk with warm lamp, open notebook and fountain pen, focused calm" },
  { slug: "mc-tristesse-retrouver-la-lumiere", size: "1152x864", scene: "sunrise breaking through forest mist, warm light reaching the ground" },
  { slug: "mc-colere-apaiser-le-feu", size: "1152x864", scene: "gentle embers in a stone hearth, cool shadows, warmth settling down" },
  { slug: "mc-culpabilite-auto-compassion", size: "1152x864", scene: "soft knitted blanket and warm cup of tea in gentle morning light, self kindness" },
  { slug: "mc-deuil-traverser-la-perte", size: "1152x864", scene: "lone tree on a gentle hill at dusk, soft fog, quiet dignity of loss" },
  { slug: "mc-estime-de-soi-solide", size: "1152x864", scene: "steady mountain peak at dawn, solid rock, confident warm light" },
  { slug: "mc-burnout-recuperer-l-energie", size: "1152x864", scene: "shaded garden hammock swaying gently, restful afternoon light" },
  { slug: "mc-meditation-construire-sa-pratique", size: "1152x864", scene: "meditation cushion by a bright window, plants, morning calm" },
  { slug: "mc-rituel-matin-soir-ancrage", size: "1152x864", scene: "sunrise over a calm sea horizon, warm golden sky meeting still water" },
  { slug: "mc-lacher-prise-art-d-accepter", size: "1152x864", scene: "autumn leaves floating slowly on calm water, letting go" },
  { slug: "mc-habitudes-40-jours", size: "1152x864", scene: "winding stone path up a gentle hill in morning mist, steady steps" },
  { slug: "mc-parler-en-public-presence", size: "1152x864", scene: "empty stage with a single warm spotlight, quiet anticipation" },
  { slug: "mc-reussite-equilibre-ambition", size: "1152x864", scene: "balanced zen stones on smooth rock at golden hour, harmony and ambition" },
  { slug: "mc-confiance-assertivite-travail", size: "1152x864", scene: "open modern office window at soft dawn, city lights fading into daylight" },
  { slug: "mc-energie-pro-prevenir-burnout", size: "1152x864", scene: "invigorating morning trail through gentle hills, fresh golden energy" },
  { slug: "mc-leadership-conscient", size: "1152x864", scene: "elegant brass compass on a wooden desk in warm directional light" },
  { slug: "mc-abondance-mental-argent", size: "1152x864", scene: "abundant wheat field at golden hour, generous warm harvest light" },
  { slug: "mc-decider-clarte-mentale", size: "1152x864", scene: "crystal clear alpine lake, crisp air, perfect mental clarity" },
  { slug: "mc-parent-serenite-education", size: "1152x864", scene: "cozy kitchen corner with warm light, wooden toys and a child's drawing" },
  { slug: "mc-couple-connexion-profonde", size: "1152x864", scene: "two comfortable chairs facing each other by a bright window, warm intimate light" },
  { slug: "mc-pardon-se-liberer", size: "1152x864", scene: "a bird taking flight from an open window, light flooding in, freedom" },
  { slug: "mc-ecrans-sans-esclavage", size: "1152x864", scene: "phone resting in an open drawer, desk with books and green plant, reclaimed time" },
];

function palette(voie: "mus" | "uni"): string {
  return voie === "mus" ? MUS : UNI;
}

async function main() {
  // Utilisation: bun scripts/gen-mc-images.ts [--from N --to M] — tranche de ITEMS (skip héros régénérés)
  const args = process.argv.slice(2);
  const gi = args.indexOf("--from");
  const ti = args.indexOf("--to");
  const from = gi >= 0 ? parseInt(args[gi + 1], 10) : 0;
  const to = ti >= 0 ? parseInt(args[ti + 1], 10) : ITEMS.length;
  const slice = ITEMS.slice(from, to);
  console.log(`Génération items ${from}→${to} (${slice.length})`);
  const zai = await ZAI.create();
  fs.mkdirSync(OUT, { recursive: true });

  // détermination de la voie par slug
  const musSet = new Set([
    "hero-musulman", "mc-anxiete-presence-apaisante", "mc-tristesse-aube-apres-nuit", "mc-colere-miroir-relationnel",
    "mc-culpabilite-tawba-trois-actes", "mc-deuil-mer-de-l-ame", "mc-estime-miroir-interieur", "mc-burnout-rallumer-la-flamme",
    "mc-dhikr-du-coeur-methode", "mc-qiyam-batir-ses-nuits", "mc-tawakkul-lacher-prise", "mc-habitudes-baraka-40-jours",
    "mc-ramadan-preparer-son-coeur", "mc-reussir-sans-se-perdre", "mc-tawakkul-au-travail", "mc-burnout-travail-energie-baraka",
    "mc-leadership-du-coeur", "mc-rizq-provision-et-confiance", "mc-decisions-et-silence", "mc-elever-un-enfant-serein",
    "mc-couple-et-baraka", "mc-khushu-priere-vivante", "mc-pardon-liberation-du-coeur", "mc-ecrans-presence-numerique",
    "mc-dormir-en-paix-nuit-apaisee", "mc-parler-en-public-baraka", "mc-jeunes-focus-et-baraka",
  ]);

  let ok = 0, fail = 0;
  for (const it of slice) {
    const out = path.join(OUT, `${it.slug}.png`);
    const pal = palette(musSet.has(it.slug) ? "mus" : "uni");
    const prompt = `${it.scene}, ${pal}${STYLE}`;
    let done = false;
    for (let attempt = 1; attempt <= 3 && !done; attempt++) {
      try {
        const res = await zai.images.generations.create({ prompt, size: it.size });
        const b64 = res?.data?.[0]?.base64;
        if (!b64) throw new Error("empty response");
        fs.writeFileSync(out, Buffer.from(b64, "base64"));
        done = true;
        ok++;
        console.log(`OK ${it.slug} (${it.size})`);
      } catch (e) {
        console.error(`ERR ${it.slug} essai ${attempt}: ${String(e).slice(0, 120)}`);
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
    if (!done) fail++;
  }
  console.log(`TERMINÉ — ${ok} réussies, ${fail} échecs sur ${ITEMS.length}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
