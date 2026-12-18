/**
 * Kesalahan pada isi file JSON di folder data/.
 * Pesannya menyebut file & bagian yang salah, contoh:
 *   data/links.json → menu[2] → list: "grab" tidak dikenal. Pilihan: maps, grabfood
 * sehingga build (npm run build / Vercel) berhenti dengan petunjuk yang jelas.
 */
export class ContentError extends Error {
  constructor(readonly path: string, detail: string) {
    super(`${path}: ${detail}`);
    this.name = "ContentError";
  }
}
