"use client";

import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";

export function useContent(collection: string, lang: string) {
  const [data, setData] = useState<Record<string, string> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      setLoading(true);
      try {
        const snap = await getDoc(doc(db, collection, lang));
        if (snap.exists()) {
          setData(snap.data() as Record<string, string>);
        }
      } catch (e) {
        console.error("Firestore fetch error:", e);
      }
      setLoading(false);
    }
    fetch();
  }, [collection, lang]);

  return { data, loading };
}
