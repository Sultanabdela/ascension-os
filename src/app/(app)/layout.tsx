"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { useGameStore } from "@/lib/store/game-store";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useGameStore((s) => s.isAuthenticated);
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (useGameStore.persist.hasHydrated()) setHydrated(true);
    return useGameStore.persist.onFinishHydration(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (hydrated && !isAuthenticated) router.replace("/login");
  }, [hydrated, isAuthenticated, router]);

  if (!hydrated || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-cyan-400 font-mono text-sm animate-pulse">
          {!hydrated ? "Loading local save..." : "Initializing System..."}
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-4 md:p-6 lg:p-8 pt-16 lg:pt-8 overflow-auto">{children}</main>
    </div>
  );
}
