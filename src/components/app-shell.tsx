"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppState } from "@/lib/app-state";
import { MarketingHeader } from "@/components/marketing-header";
import { MarketingFooter } from "@/components/marketing-footer";

const protectedPrefixes = [
  "/dashboard",
  "/documents",
  "/alerts",
  "/settings",
  "/agents",
];

const authPages = ["/login", "/signup"];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { hydrated, settings, user } = useAppState();

  const onProtectedRoute = protectedPrefixes.some((prefix) =>
    pathname.startsWith(prefix),
  );

  useEffect(() => {
    document.body.dataset.theme = settings.theme;
  }, [settings.theme]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    if (pathname === "/" && user) {
      router.replace("/dashboard");
      return;
    }

    if (authPages.includes(pathname) && user) {
      router.replace("/dashboard");
      return;
    }

    if (onProtectedRoute && !user) {
      router.replace("/login");
    }
  }, [hydrated, onProtectedRoute, pathname, router, user]);

  const showMarketingChrome = !onProtectedRoute && (!hydrated || !user);

  if (!hydrated && onProtectedRoute) {
    return (
      <div className="app-loading">
        <div className="app-loading-card">
          <div className="app-loading-logo">
            Chana<span>kya</span>
          </div>
          <div className="app-loading-text">Restoring your workspace...</div>
        </div>
      </div>
    );
  }

  if (hydrated && onProtectedRoute && !user) {
    return (
      <div className="app-loading">
        <div className="app-loading-card">
          <div className="app-loading-logo">
            Chana<span>kya</span>
          </div>
          <div className="app-loading-text">Redirecting to login...</div>
        </div>
      </div>
    );
  }

  return (
    <>
      {showMarketingChrome ? <MarketingHeader /> : null}
      {children}
      {showMarketingChrome && pathname !== "/login" && pathname !== "/signup" ? (
        <MarketingFooter />
      ) : null}
    </>
  );
}
