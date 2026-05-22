/**
 * All game data is stored only in this browser's localStorage.
 * Nothing is sent to a server — progress stays on your computer.
 */
export const LOCAL_STORAGE_KEY = "ascension-os-storage";

export function getLocalStorage() {
  if (typeof window === "undefined") {
    return {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    };
  }
  return window.localStorage;
}

export function clearLocalGameData() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(LOCAL_STORAGE_KEY);
  }
}

export function hasLocalGameData(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(LOCAL_STORAGE_KEY) != null;
}
