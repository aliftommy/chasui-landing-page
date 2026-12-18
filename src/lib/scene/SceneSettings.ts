import type { JsonReader } from "../content/JsonReader";

export interface SceneSettings {
  leafColors: string[];
  leafSize: [number, number];
  maxLeaves: number;
  startLeaves: [number, number];
  idleLeafEverySeconds: [number, number];
  gust: {
    everySeconds: [number, number];
    leaves: [number, number];
    windLines: [number, number];
  };
  tap: {
    leaves: [number, number];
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
