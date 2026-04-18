"use client";

import { useState, useEffect, useCallback } from "react";
import { Artifact } from "@/lib/artifacts";
import {
  getCollection,
  addToCollection,
  removeFromCollection,
  isInCollection,
} from "@/lib/collection";

export function useCollection() {
  const [collection, setCollection] = useState<Artifact[]>([]);

  useEffect(() => {
    setCollection(getCollection());
  }, []);

  const acquire = useCallback((artifact: Artifact) => {
    addToCollection(artifact);
    setCollection(getCollection());
  }, []);

  const remove = useCallback((id: string) => {
    removeFromCollection(id);
    setCollection(getCollection());
  }, []);

  const has = useCallback((id: string) => {
    return isInCollection(id);
  }, []);

  return { collection, acquire, remove, has };
}
