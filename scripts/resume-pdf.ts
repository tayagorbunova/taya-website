import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { preview } from "astro";
import { PDFDict, PDFDocument, PDFName } from "pdf-lib";
import { chromium } from "playwright";

const ROOT = new URL("..", import.meta.url);
const PAGE = "/resume";
const OUTPUT = new URL("public/taya-gorbunova-resume.pdf", ROOT);
const TITLE = "Taya Gorbunova, Product Engineer";
const AUTHOR = "Taya Gorbunova";
const PRINTER_FIELDS = ["Creator", "Producer"];

async function print() {
  const server = await preview({
    root: fileURLToPath(ROOT),
    logLevel: "error",
    server: { port: 0 },
  });
  const browser = await chromium.launch();

  try {
    const page = await browser.newPage();
    const response = await page.goto(`http://localhost:${server.port}${PAGE}`);

    if (!response?.ok()) {
      throw new Error(`${PAGE} answered ${response?.status() ?? "nothing"}`);
    }

    await page.emulateMedia({ media: "print" });
    await page.evaluate(() => document.fonts.ready);

    return await page.pdf({ preferCSSPageSize: true, tagged: true });
  } finally {
    await browser.close();
    await server.stop();
  }
}

async function label(printed: Uint8Array) {
  const pdf = await PDFDocument.load(printed, { updateMetadata: false });
  const info = pdf.context.lookup(pdf.context.trailerInfo.Info, PDFDict);

  for (const field of PRINTER_FIELDS) {
    info.delete(PDFName.of(field));
  }

  pdf.setTitle(TITLE);
  pdf.setAuthor(AUTHOR);

  return pdf.save();
}

await writeFile(OUTPUT, await label(await print()));
