import { ContentError } from "./ContentError";

/**
 * Pembaca JSON yang mengecek tipe setiap nilai sambil mencatat
 * "alamat"-nya (file → kunci → indeks), supaya pesan error jelas.
 */
export class JsonReader {
  private constructor(
    private readonly value: unknown,
    readonly path: string,
  ) {}

  static root(value: unknown, file: string): JsonReader {
    return new JsonReader(value, file);
  }

  fail(detail: string): never {
    throw new ContentError(this.path, detail);
  }

  /** Bagian wajib dari sebuah objek. */
  field(key: string): JsonReader {
    const child = this.optional(key);
    if (!child) this.fail(`bagian "${key}" wajib diisi`);
    return child;
  }

  /** Bagian yang boleh tidak ada (null / kosong dianggap tidak ada). */
  optional(key: string): JsonReader | null {
    const obj = this.object();
    const v = obj[key];
    if (v === undefined || v === null || v === "") return null;
    return new JsonReader(v, `${this.path} → ${key}`);
  }

  has(key: string): boolean {
    return this.optional(key) !== null;
  }

  object(): Record<string, unknown> {
    if (typeof this.value !== "object" || this.value === null || Array.isArray(this.value)) {
      this.fail("harus berupa objek { ... }");
    }
    return this.value as Record<string, unknown>;
  }

  /** Objek berisi pasangan kunci → nilai (mis. daftar nomor WhatsApp). */
  entries(): [string, JsonReader][] {
    return Object.keys(this.object()).map((key) => [key, this.field(key)]);
  }

  array(): JsonReader[] {
    if (!Array.isArray(this.value)) this.fail("harus berupa daftar [ ... ]");
    return this.value.map((v, i) => new JsonReader(v, `${this.path}[${i}]`));
  }

  string(): string {
    if (typeof this.value !== "string" || this.value.trim() === "") {
      this.fail("harus berupa teks yang tidak kosong");
    }
    return this.value.trim();
  }

  number(): number {
    if (typeof this.value !== "number" || !Number.isFinite(this.value)) {
      this.fail("harus berupa angka");
    }
    return this.value;
  }

  /** Angka di antara min dan max (inklusif). */
  numberBetween(min: number, max: number): number {
    const n = this.number();
    if (n < min || n > max) this.fail(`harus di antara ${min} dan ${max}`);
    return n;
  }

  /** Rentang [dari, sampai], mis. [8, 11]. */
  range(min = 0, max = Number.MAX_SAFE_INTEGER): [number, number] {
    const items = this.array();
    if (items.length !== 2) this.fail("harus berisi 2 angka: [dari, sampai]");
    const [a, b] = items.map((item) => item.numberBetween(min, max));
    if (a > b) this.fail(`angka pertama (${a}) tidak boleh lebih besar dari angka kedua (${b})`);
    return [a, b];
  }

  stringList(): string[] {
    const items = this.array().map((item) => item.string());
    if (items.length === 0) this.fail("tidak boleh kosong");
    return items;
  }

  /** Alamat web lengkap, diawali https:// */
  url(): string {
    const text = this.string();
    if (!/^https?:\/\/\S+$/i.test(text)) this.fail(`"${text}" bukan link yang valid (harus diawali https://)`);
    return text;
  }

  /** Path file di folder public/, diawali "/" (mis. /assets/logo.webp). */
  assetPath(): string {
    const text = this.string();
    if (!text.startsWith("/")) this.fail(`"${text}" harus diawali "/" (contoh: /assets/logo.webp)`);
    return text;
  }

  /** Teks yang harus salah satu dari pilihan. */
  oneOf<T extends string>(choices: readonly T[]): T {
    const text = this.string();
    if (!choices.includes(text as T)) {
      this.fail(`"${text}" tidak dikenal. Pilihan: ${choices.join(", ")}`);
    }
    return text as T;
  }
}
