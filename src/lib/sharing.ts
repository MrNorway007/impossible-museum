import { Artifact } from "./artifacts";

export function encodeArtifact(artifact: Artifact): string {
  const data = JSON.stringify({
    n: artifact.name,
    d: artifact.description,
    b: artifact.backstory,
    c: artifact.civilization,
    e: artifact.era,
    m: artifact.material,
  });
  return btoa(unescape(encodeURIComponent(data)));
}

export function decodeArtifact(encoded: string): Artifact | null {
  try {
    const data = JSON.parse(decodeURIComponent(escape(atob(encoded))));
    return {
      id: "shared-" + Math.random().toString(36).substring(2, 8),
      name: data.n,
      description: data.d,
      backstory: data.b,
      civilization: data.c,
      era: data.e,
      material: data.m,
    };
  } catch {
    return null;
  }
}

export function getShareUrl(artifact: Artifact): string {
  const encoded = encodeArtifact(artifact);
  if (typeof window !== "undefined") {
    return `${window.location.origin}/shared?artifact=${encoded}`;
  }
  return `/shared?artifact=${encoded}`;
}
