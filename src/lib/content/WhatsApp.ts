import type { JsonReader } from "./JsonReader";

/** Satu nomor WhatsApp (format internasional tanpa "+", mis. 6281234567890). */
export class WhatsAppContact {
  constructor(
    readonly id: string,
    readonly number: string,
  ) {}

  /** Link wa.me, dengan pesan pembuka bila ada. */
  link(message?: string): string {
    const base = `https://wa.me/${this.number}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
  }
}

/** Kumpulan nomor WhatsApp dari data/site.json → whatsapp. */
export class WhatsAppDirectory {
  private readonly contacts = new Map<string, WhatsAppContact>();

  constructor(reader: JsonReader) {
    for (const [id, value] of reader.entries()) {
      const number = value.string().replace(/[\s-]/g, "");
      if (!/^[1-9]\d{7,14}$/.test(number)) {
        value.fail(`nomor "${number}" harus format internasional tanpa "+" atau "0" di depan, contoh: 6281234567890`);
      }
      this.contacts.set(id, new WhatsAppContact(id, number));
    }
  }

  /** Ambil nomor berdasarkan nama (mis. "admin"); error jelas bila tidak ada. */
  get(reader: JsonReader): WhatsAppContact {
    const id = reader.oneOf([...this.contacts.keys()]);
    return this.contacts.get(id)!;
  }
}
