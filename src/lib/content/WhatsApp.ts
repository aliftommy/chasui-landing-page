import type { JsonReader } from "./JsonReader";

export class WhatsAppContact {
  constructor(
    readonly id: string,
    readonly number: string,
  ) {}

  link(message?: string): string {
    const base = `https://wa.me/${this.number}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
  }
}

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

  get(reader: JsonReader): WhatsAppContact {
    const id = reader.oneOf([...this.contacts.keys()]);
    return this.contacts.get(id)!;
  }
}
