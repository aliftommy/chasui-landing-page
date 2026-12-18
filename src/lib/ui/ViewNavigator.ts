export class ViewNavigator {
  private readonly byHash: Map<string, string>;

  constructor(lists: readonly { id: string; hash: string }[]) {
    this.byHash = new Map(lists.map((list) => [list.hash, list.id]));
  }

  current(): string | null {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    return this.byHash.get(hash) ?? null;
  }

  open(listId: string, hash: string): void {
    window.history.pushState({ view: listId }, "", `#${hash}`);
  }

  back(): boolean {
    const state = window.history.state as { view?: string } | null;
    if (state?.view) {
      window.history.back();
      return false;
    }
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    return true;
  }

  subscribe(onChange: (listId: string | null) => void): () => void {
    const handler = () => onChange(this.current());
    window.addEventListener("popstate", handler);
    return () => window.removeEventListener("popstate", handler);
  }
}
