import { ICON_NAMES, type IconName } from "./icons";
import type { JsonReader } from "./JsonReader";
import type { OutletDirectory, OutletList } from "./outlets";
import type { LinkProps } from "./types";
import type { WhatsAppContact, WhatsAppDirectory } from "./WhatsApp";

/** Dasar semua tombol/link: punya label, ikon, dan tujuan (href). */
export abstract class MenuLink {
  constructor(
    readonly label: string,
    readonly icon: IconName,
  ) {}

  abstract get href(): string;

  /** Link ke luar situs dibuka di tab baru. */
  get external(): boolean {
    return true;
  }

  toProps(): LinkProps {
    return { label: this.label, icon: this.icon, href: this.href, external: this.external };
  }
}

/** Link biasa ke alamat web. */
export class UrlLink extends MenuLink {
  constructor(label: string, icon: IconName, private readonly url: string) {
    super(label, icon);
  }

  get href(): string {
    return this.url;
  }
}

/** Link chat WhatsApp, dengan pesan pembuka bila ada. */
export class WhatsAppLink extends MenuLink {
  constructor(
    label: string,
    icon: IconName,
    private readonly contact: WhatsAppContact,
    private readonly message?: string,
  ) {
    super(label, icon);
  }

  get href(): string {
    return this.contact.link(this.message);
  }
}

/** Tombol yang membuka daftar outlet di halaman yang sama (mis. #grabfood). */
export class ListLink extends MenuLink {
  constructor(label: string, icon: IconName, readonly list: OutletList) {
    super(label, icon);
  }

  get href(): string {
    return `#${this.list.hash}`;
  }

  get external(): boolean {
    return false;
  }

  toProps(): LinkProps {
    return { ...super.toProps(), listId: this.list.id };
  }
}

/**
 * Membuat MenuLink yang tepat dari satu item JSON:
 *   "url"       → UrlLink
 *   "whatsapp"  → WhatsAppLink (+ "message" opsional)
 *   "list"      → ListLink
 */
export class LinkFactory {
  constructor(
    private readonly whatsapp: WhatsAppDirectory,
    private readonly directory: OutletDirectory,
  ) {}

  create(reader: JsonReader): MenuLink {
    const label = reader.field("label").string();
    const icon = reader.field("icon").oneOf(ICON_NAMES);
    const kinds = ["url", "whatsapp", "list"].filter((key) => reader.has(key));
    if (kinds.length !== 1) {
      reader.fail('isi tepat satu dari "url", "whatsapp", atau "list"');
    }

    switch (kinds[0]) {
      case "url":
        return new UrlLink(label, icon, reader.field("url").url());
      case "whatsapp":
        return new WhatsAppLink(
          label,
          icon,
          this.whatsapp.get(reader.field("whatsapp")),
          reader.optional("message")?.string(),
        );
      default:
        return new ListLink(label, icon, this.directory.find(reader.field("list")));
    }
  }
}
