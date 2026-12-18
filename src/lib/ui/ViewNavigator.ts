/**
 * Menghubungkan tampilan daftar (Store Locations, GrabFood, ...) dengan
 * alamat #hash & tombol "back" browser:
 * - membuka daftar menambah riwayat (…/#grabfood)
 * - tombol ‹ di halaman & tombol back HP sama-sama kembali ke menu
 * - link langsung …/#lokasi membuka daftarnya
 */
export class ViewNavigator {
  /** hash → id daftar */
  private readonly byHash: Map<string, string>;

  constructor(lists: readonly { id: string; hash: string }[]) {
    this.byHash = new Map(lists.map((list) => [list.hash, list.id]));
  }

  /** Daftar yang ditunjuk alamat sekarang, atau null (menu utama). */
  current(): string | null {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    return this.byHash.get(hash) ?? null;
  }

  open(listId: string, hash: string): void {
    window.history.pushState({ view: listId }, "", `#${hash}`);
  }

  /**
   * Kembali ke menu. Kalau daftar dibuka dari menu, pakai history.back()
   * supaya sinkron dengan tombol back browser; kalau dibuka lewat link
   * langsung, cukup hapus #hash dari alamat.
   * Mengembalikan true bila tampilan perlu diganti langsung.
   */
  back(): boolean {
    const state = window.history.state as { view?: string } | null;
    if (state?.view) {
      window.history.back();
      return false;
    }
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    return true;
  }

  /** Dengarkan tombol back/forward browser. */
  subscribe(onChange: (listId: string | null) => void): () => void {
    const handler = () => onChange(this.current());
    window.addEventListener("popstate", handler);
    return () => window.removeEventListener("popstate", handler);
  }
}
