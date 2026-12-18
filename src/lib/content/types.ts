import type { IconName } from "./icons";

export interface LinkProps {
  label: string;
  icon: IconName;
  href: string;
  external: boolean;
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
