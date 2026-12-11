"use client";

import { useEffect, useState } from "react";

export type Me = {
  id: number;
  student_name: string;
  email: string;
  profile_picture: string | null;
};

export function useMe() {
  const [me, setMe] = useState<Me | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => {
        if (!res.ok) throw new Error("not logged in");
        return res.json();
      })
      .then(setMe)
      .catch(() => setMe(null))
      .finally(() => setLoading(false));
  }, []);

  return { me, loading };
}