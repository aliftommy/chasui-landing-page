import type { JsonReader } from "../content/JsonReader";

/** Pengaturan animasi pohon dari data/scene.json. */
export interface SceneSettings {
  /** warna daun yang jatuh (dipilih acak) */
  leafColors: string[];
  /** ukuran daun relatif terhadap lebar gambar, mis. [0.024, 0.036] */
  leafSize: [number, number];
  /** batas daun di layar dari angin */
  maxLeaves: number;
  /** daun yang sudah melayang saat halaman dibuka */
  startLeaves: [number, number];
  /** jarak antar daun yang jatuh di sela hembusan (detik) */
  idleLeafEverySeconds: [number, number];
  gust: {
    /** jarak antar hembusan angin (detik) */
    everySeconds: [number, number];
    /** daun yang lepas tiap hembusan */
    leaves: [number, number];
    /** garis angin tiap hembusan */
    windLines: [number, number];
  };
  tap: {
    /** daun yang jatuh tiap 1x pohon disentuh */
    leaves: [number, number];
    /** batas total daun di layar saat pohon disentuh berkali-kali */
    maxLeaves: number;
  };
}

export function readSceneSettings(reader: JsonReader): SceneSettings {
  const colors = reader.field("leafColors");
  const leafColors = colors.stringList();
  leafColors.forEach((color, i) => {
    if (!/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(color)) colors.array()[i].fail(`"${color}" harus kode warna, contoh #9C7B33`);
  });
  const gust = reader.field("gust");
  const tap = reader.field("tap");
  return {
    leafColors,
    leafSize: reader.field("leafSize").range(0.005, 0.2),
    maxLeaves: reader.field("maxLeaves").numberBetween(0, 200),
    startLeaves: reader.field("startLeaves").range(0, 30),
    idleLeafEverySeconds: reader.field("idleLeafEverySeconds").range(0.2, 60),
    gust: {
      everySeconds: gust.field("everySeconds").range(1, 600),
      leaves: gust.field("leaves").range(0, 50),
      windLines: gust.field("windLines").range(0, 10),
    },
    tap: {
      leaves: tap.field("leaves").range(0, 50),
      maxLeaves: tap.field("maxLeaves").numberBetween(0, 200),
    },
  };
}
