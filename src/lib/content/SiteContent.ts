import linksJson from "@data/links.json";
import outletsJson from "@data/outlets.json";
import sceneJson from "@data/scene.json";
import siteJson from "@data/site.json";

import { readSceneSettings, type SceneSettings } from "../scene/SceneSettings";
import { JsonReader } from "./JsonReader";
import { LinkFactory, type MenuLink } from "./links";
import { OpeningHours } from "./OpeningHours";
import { OutletDirectory } from "./outlets";
import { WhatsAppDirectory } from "./WhatsApp";

export interface SiteInfo {
  url: string;
  title: string;
  description: string;
  shareTitle: string;
  shareDescription: string;
  shareImage: string;
  favicon: string;
  appleIcon: string;
  themeColor: string;
}

export interface BrandInfo {
  name: string;
  tagline: string;
  highlights: string[];
  logo: string;
  logoFull: string;
  logoAlt: string;
  heroAlt: string;
}

/**
 * Semua isi situs, dibaca & dicek dari folder data/:
 *   data/site.json     → info situs, merek, jam buka, nomor WhatsApp, footer
 *   data/links.json    → ikon sosial media & tombol menu utama
 *   data/outlets.json  → daftar outlet (Store Locations, GrabFood, GoFood, ShopeeFood)
 *   data/scene.json    → pengaturan animasi pohon & daun
 */
export class SiteContent {
  private constructor(
    readonly site: SiteInfo,
    readonly brand: BrandInfo,
    readonly hours: OpeningHours,
    readonly socials: readonly MenuLink[],
    readonly menu: readonly MenuLink[],
    readonly outlets: OutletDirectory,
    readonly scene: SceneSettings,
    readonly copyright: string,
  ) {}

  static load(): SiteContent {
    const siteFile = JsonReader.root(siteJson, "data/site.json");
    const linksFile = JsonReader.root(linksJson, "data/links.json");
    const outletsFile = JsonReader.root(outletsJson, "data/outlets.json");
    const sceneFile = JsonReader.root(sceneJson, "data/scene.json");

    const whatsapp = new WhatsAppDirectory(siteFile.field("whatsapp"));
    const outlets = OutletDirectory.fromJson(outletsFile);
    const factory = new LinkFactory(whatsapp, outlets);

    return new SiteContent(
      SiteContent.readSite(siteFile.field("site")),
      SiteContent.readBrand(siteFile.field("brand")),
      OpeningHours.fromJson(siteFile.field("hours")),
      linksFile.field("socials").array().map((item) => factory.create(item)),
      linksFile.field("menu").array().map((item) => factory.create(item)),
      outlets,
      readSceneSettings(sceneFile),
      siteFile.field("footer").field("copyright").string(),
    );
  }

  private static readSite(r: JsonReader): SiteInfo {
    return {
      url: r.field("url").url(),
      title: r.field("title").string(),
      description: r.field("description").string(),
      shareTitle: r.field("shareTitle").string(),
      shareDescription: r.field("shareDescription").string(),
      shareImage: r.field("shareImage").assetPath(),
      favicon: r.field("favicon").assetPath(),
      appleIcon: r.field("appleIcon").assetPath(),
      themeColor: r.field("themeColor").string(),
    };
  }

  private static readBrand(r: JsonReader): BrandInfo {
    return {
      name: r.field("name").string(),
      tagline: r.field("tagline").string(),
      highlights: r.field("highlights").stringList(),
      logo: r.field("logo").assetPath(),
      logoFull: r.field("logoFull").assetPath(),
      logoAlt: r.field("logoAlt").string(),
      heroAlt: r.field("heroAlt").string(),
    };
  }
}

/** Isi situs yang sudah dicek, dipakai oleh halaman & metadata. */
export const siteContent = SiteContent.load();
