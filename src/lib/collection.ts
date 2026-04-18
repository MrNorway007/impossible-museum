import { Artifact } from "./artifacts";

const COLLECTION_KEY = "impossible-museum-collection";

export function getCollection(): Artifact[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(COLLECTION_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addToCollection(artifact: Artifact): void {
  const collection = getCollection();
  if (collection.some((a) => a.id === artifact.id)) return;
  collection.push({ ...artifact, acquiredAt: Date.now() });
  localStorage.setItem(COLLECTION_KEY, JSON.stringify(collection));
}

export function removeFromCollection(id: string): void {
  const collection = getCollection().filter((a) => a.id !== id);
  localStorage.setItem(COLLECTION_KEY, JSON.stringify(collection));
}

export function isInCollection(id: string): boolean {
  return getCollection().some((a) => a.id === id);
}
