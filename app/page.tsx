"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getAuthUser } from "@/lib/auth";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const user = getAuthUser();
    if (user) {
      router.push("/dashboard/registros");
    } else {
      router.push("/login");
    }
  }, [router]);

  return null;
}
