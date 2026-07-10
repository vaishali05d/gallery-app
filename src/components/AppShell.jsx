"use client";

import { useCallback, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AppContext } from "@/context/AppContext";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AppShell({ children }) {
  const [activeTab,   setActiveTabState] = useState("home");
  const [search,      setSearch]         = useState("");
  const [showUpload,  setShowUploadState] = useState(false);

  const router   = useRouter();
  const pathname = usePathname();

  // The gallery tabs and the upload modal only exist on "/" — if a nav
  // action fires from another route (e.g. /how-it-works), hop home too.
  const goHome = useCallback(() => {
    if (pathname !== "/") router.push("/");
  }, [pathname, router]);

  const setActiveTab = useCallback((tab) => {
    setActiveTabState(tab);
    goHome();
  }, [goHome]);

  const setShowUpload = useCallback((open) => {
    setShowUploadState(open);
    if (open) goHome();
  }, [goHome]);

  return (
    <AppContext.Provider value={{ activeTab, setActiveTab, search, setSearch, showUpload, setShowUpload }}>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        search={search}
        setSearch={setSearch}
        onUploadClick={() => setShowUpload(true)}
      />
      {children}
      <Footer
        onUploadClick={() => setShowUpload(true)}
        onExploreClick={() => setActiveTab("media")}
        setActiveTab={setActiveTab}
      />
    </AppContext.Provider>
  );
}
