// Micro-podcast social Sounawa — génération TTS des 2 pilotes (voie musulmane + voie universelle).
// Sortie: WAV 24 kHz par segment dans /home/z/my-project/download/podcast-social/.segments/
// Assemblage (silence + segments + MP3) fait ensuite par ffmpeg via scripts/make_podcast_social.sh
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/download/podcast-social/.segments';
fs.mkdirSync(OUT, { recursive: true });

const VOICE = 'xiaochen';
const SPEED = 0.95;

const EPISODES = [
  {
    key: 'e01-voie-musulmane',
    chunks: [
      `Quatre secondes de silence. Prends le temps de poser ta journée. Si tu récites le Coran depuis des années, sans que ton cœur tremble jamais, cet épisode est pour toi. Un homme de la quarantaine m'a dit un jour, près de la fenêtre de la salle de prière : ça fait quatre ans que je lis un hizb par jour. Tout le Coran, deux fois par an. Et j'ai réalisé que pas un seul verset ne m'avait arrêté. Pas un. Il pleurait en le disant. Pas de grosses larmes. Cette pluie fine qui vient quand on met enfin des mots sur ce qu'on porte depuis des années.`,
      `Voilà ce que j'ai compris. Le Coran n'est pas un dossier qu'on dépose à la fin de la journée. C'est une adresse. La quantité n'a jamais fabriqué la présence. Un verset qui t'arrête vaut mieux que trente pages qui te traversent. Alors demain, fais plus petit. Lis un seul verset. Puis demande-toi : qu'est-ce que ça change pour ma journée, maintenant ? Si la réponse est rien, relis-le. Jusqu'à ce que quelque chose bouge. Ici, chaque semaine, un pas concret vers un cœur vivant. C'est Sounawa. Le lien est en bio. Et partage cet épisode à celui qui lit sans être touché.`,
    ],
  },
  {
    key: 'e01-voie-universelle',
    chunks: [
      `Quatre secondes de silence. Cette pause, c'est ta place. Une histoire vraie, sans nom. Tous les matins, pendant quatre ans, le même homme ouvre le même livre, au même endroit. Il connaît chaque page par cœur. Et un jour, il l'avoue : je ne me souviens pas d'une seule ligne qui m'ait arrêté. Pas une. Quatre ans de fidélité, et rien qui ne reste. Tu te reconnais ? Le sport coché chaque matin, mais plus aucune force dedans. La prière, la méditation, le journal, la lecture. Les gestes sont là. La présence, elle, est partie en douce.`,
      `Ce n'est pas de la discipline. C'est de l'absence déguisée en discipline. Et la solution n'est pas d'en faire plus. C'est de faire plus petit, mais tout entier dedans. Cette semaine, choisis une seule pratique quotidienne. Une seule. Et coupe-la de moitié. Moitié du temps, mais toi tout entier : sans téléphone à côté, sans penser à la suite. La profondeur ne se mesure pas au volume. Ici, chaque semaine, un pas concret pour redevenir présent à ta propre vie. C'est Sounawa. Le lien est en bio. Partage ce son à quelqu'un qui tourne à vide.`,
    ],
  },
];

async function main() {
  const zai = await ZAI.create();
  for (const ep of EPISODES) {
    for (let i = 0; i < ep.chunks.length; i++) {
      const text = ep.chunks[i];
      if (text.length > 1024) throw new Error(`${ep.key} chunk ${i + 1}: ${text.length} > 1024`);
      const out = `${OUT}/${ep.key}-part${i + 1}.wav`;
      if (fs.existsSync(out) && fs.statSync(out).size > 100000) { console.log(`skip ${out}`); continue; }
      for (let t = 1; t <= 4; t++) {
        try {
          const r = await zai.audio.tts.create({ input: text, voice: VOICE, speed: SPEED, response_format: 'wav', stream: false });
          const buf = Buffer.from(new Uint8Array(await r.arrayBuffer()));
          if (buf.length < 50000) throw new Error(`trop petit: ${buf.length}`);
          fs.writeFileSync(out, buf);
          console.log(`OK ${ep.key} part${i + 1}: ${Math.round(buf.length / 1024)} Ko (${text.length} car)`);
          break;
        } catch (e) {
          console.log(`${ep.key} part${i + 1} essai ${t}: ${String(e).slice(0, 80)}`);
          await new Promise(res => setTimeout(res, 8000 * t));
          if (t === 4) throw e;
        }
      }
    }
  }
  console.log('TTS terminé');
}
main().catch(e => { console.error(e); process.exit(1); });
