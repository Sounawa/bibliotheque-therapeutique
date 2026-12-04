import { buildMasterclassPdf, buildGuidePdf, buildLivretPdf, buildLogistiquePdf, buildVentePdf } from "../src/lib/mc-pdf";
import { PDFDocument } from "pdf-lib";
import { writeFileSync } from "node:fs";

const slug = "mc-anxiete-presence-apaisante";
for (const doc of ["livret", "guide", "logistique", "vente"] as const) {
  try {
    const bytes = await buildMasterclassPdf(slug, doc);
    writeFileSync(`/tmp/local-${slug}-${doc}.pdf`, bytes!);
    const re = await PDFDocument.load(bytes!);
    console.log(`${doc}: ${(bytes!.length / 1024).toFixed(1)} ko, ${re.getPageCount()} pages, title="${re.getTitle()}"`);
  } catch (e) {
    console.error(`${doc}: FAIL —`, (e as Error).message);
  }
}
// erreurs attendues
console.log("404 slug:", await buildMasterclassPdf("inexistant", "livret"));
