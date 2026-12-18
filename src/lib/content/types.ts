import type { IconName } from "./icons";

/*
 * Data polos (tanpa class) yang dikirim dari server ke komponen client.
 * Dibuat oleh method toProps() pada class di folder ini.
 */

export interface LinkProps {
  label: string;
  icon: IconName;
  href: string;
  /** true = buka di tab baru (link ke luar situs) */
  external: boolean;
  /** diisi kalau tombol membuka daftar outlet (id dari data/outlets.json) */
  listId?: string;
}

export interface OutletEntryProps {
  name: string;
  href: string;
}

export interface OutletListProps {
  id: string;
  title: string;
  hash: string;
  icon: IconName;
  items: OutletEntryProps[];
}

export interface OpeningHoursProps {
  label: string;
  open: string;
  close: string;
  utcOffset: number;
  zone: string;
}
