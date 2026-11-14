import * as Cache from "./cache";

export function activate() {
  (window as any).skipToLevel = skipToLevel;
}

function skipToLevel(worldId: number, levelId: number) {
  Cache.saveProgress({ worldId, levelId });
  window.location.reload();
}
