import { ICON_NAMES, type IconName } from "./icons";
import type { JsonReader } from "./JsonReader";
import type { OutletListProps } from "./types";

/** Satu daftar outlet, mis. "GrabFood" (id grabfood, dibuka lewat #grabfood). */
export class OutletList {
  constructor(
    readonly id: string,
    readonly title: string,
    readonly hash: string,
    readonly icon: IconName,
  ) {}

  static fromJson(reader: JsonReader): OutletList {
    const id = reader.field("id").string();
    const hashField = reader.field("hash");
    const hash = hashField.string();
    if (!/^[a-z0-9-]+$/.test(hash)) hashField.fail(`"${hash}" hanya boleh huruf kecil, angka, dan tanda "-"`);
    return new OutletList(id, reader.field("title").string(), hash, reader.field("icon").oneOf(ICON_NAMES));
  }
}

/** Satu outlet beserta link-nya di tiap daftar (maps, grabfood, ...). */
export class Outlet {
  constructor(
    readonly name: string,
    private readonly links: ReadonlyMap<string, string>,
  ) {}

  static fromJson(reader: JsonReader, lists: readonly OutletList[]): Outlet {
    const links = new Map<string, string>();
    for (const list of lists) {
      const link = reader.optional(list.id);
      if (link) links.set(list.id, link.url());
    }
    return new Outlet(reader.field("name").string(), links);
  }

  /** Link outlet ini di daftar tertentu, atau null kalau tidak ada. */
  linkFor(list: OutletList): string | null {
    return this.links.get(list.id) ?? null;
  }
}

/** Semua daftar & outlet dari data/outlets.json. */
export class OutletDirectory {
  private constructor(
    readonly lists: readonly OutletList[],
    readonly outlets: readonly Outlet[],
  ) {}

  static fromJson(reader: JsonReader): OutletDirectory {
    const lists = reader.field("lists").array().map((item) => OutletList.fromJson(item));
    OutletDirectory.ensureUnique(reader.field("lists"), lists.map((l) => l.id), "id");
    OutletDirectory.ensureUnique(reader.field("lists"), lists.map((l) => l.hash), "hash");
    const outlets = reader.field("outlets").array().map((item) => Outlet.fromJson(item, lists));
    return new OutletDirectory(lists, outlets);
  }

  private static ensureUnique(reader: JsonReader, values: string[], key: string): void {
    const seen = new Set<string>();
    for (const value of values) {
      if (seen.has(value)) reader.fail(`${key} "${value}" dipakai lebih dari sekali`);
      seen.add(value);
    }
  }

  /** Cari daftar berdasarkan id; error jelas bila tidak ada. */
  find(reader: JsonReader): OutletList {
    const id = reader.oneOf(this.lists.map((l) => l.id));
    return this.lists.find((l) => l.id === id)!;
  }

  /** Data polos untuk komponen: hanya outlet yang punya link di daftar itu. */
  toProps(): OutletListProps[] {
    return this.lists.map((list) => ({
      id: list.id,
      title: list.title,
      hash: list.hash,
      icon: list.icon,
      items: this.outlets.flatMap((outlet) => {
        const href = outlet.linkFor(list);
        return href ? [{ name: outlet.name, href }] : [];
      }),
    }));
  }
}
