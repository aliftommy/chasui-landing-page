import type { JsonReader } from "./JsonReader";
import type { OpeningHoursProps } from "./types";

/**
 * Jam operasional. Dipakai di server (teks) dan di browser
 * (cek sedang buka / tutup menurut zona waktu toko).
 */
export class OpeningHours {
  private readonly openMin: number;
  private readonly closeMin: number;

  constructor(private readonly props: OpeningHoursProps) {
    this.openMin = OpeningHours.toMinutes(props.open);
    this.closeMin = OpeningHours.toMinutes(props.close);
  }

  static fromJson(reader: JsonReader): OpeningHours {
    const time = (key: string) => {
      const field = reader.field(key);
      const text = field.string();
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(text)) field.fail(`"${text}" harus format JJ:MM, contoh 08:00`);
      return text;
    };
    return new OpeningHours({
      label: reader.field("label").string(),
      open: time("open"),
      close: time("close"),
      utcOffset: reader.field("utcOffset").numberBetween(-12, 14),
      zone: reader.field("zone").string(),
    });
  }

  private static toMinutes(hhmm: string): number {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  }

  /** "08.00 – 23.30 WITA" */
  get range(): string {
    const label = (hhmm: string) => hhmm.replace(":", ".");
    return `${label(this.props.open)} – ${label(this.props.close)} ${this.props.zone}`;
  }

  /** "Open Daily · 08.00 – 23.30 WITA" */
  get text(): string {
    return `${this.props.label} · ${this.range}`;
  }

  /** Sedang buka pada waktu tertentu? (mendukung jam tutup lewat tengah malam) */
  isOpenAt(date: Date = new Date()): boolean {
    const minutes =
      (((date.getUTCHours() * 60 + date.getUTCMinutes() + this.props.utcOffset * 60) % 1440) + 1440) % 1440;
    if (this.openMin <= this.closeMin) return minutes >= this.openMin && minutes < this.closeMin;
    return minutes >= this.openMin || minutes < this.closeMin;
  }

  toProps(): OpeningHoursProps {
    return { ...this.props };
  }
}
