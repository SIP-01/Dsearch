import { lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";

import Index from "./pages/Index";

/* Keep the search route in the initial bundle. The ecosystem, settings and
   admin screens are loaded only when visited, reducing first-load JS for
   mobile web and the Android WebView. */
const Policy = lazy(() => import("./pages/Policy"));
const About = lazy(() => import("./pages/About"));
const Settings = lazy(() => import("./pages/Settings"));
const Explore = lazy(() => import("./pages/Explore"));
const Admin = lazy(() => import("./pages/Admin"));
const Partners = lazy(() => import("./pages/Partners"));
const RemoteLoginSuccess = lazy(() => import("./pages/RemoteLoginSuccess"));
const NetworkPage = lazy(() => import("./pages/Network"));
const BuildPage = lazy(() => import("./pages/Build"));
const BuildCrawlstr = lazy(() => import("./pages/BuildCrawlstr"));
const BuildIndexstr = lazy(() => import("./pages/BuildIndexstr"));
const BuildRelay = lazy(() => import("./pages/BuildRelay"));
const ProtocolPage = lazy(() => import("./pages/Protocol"));
const ProtocolSip01 = lazy(() => import("./pages/ProtocolSip01"));
const ProtocolSip02 = lazy(() => import("./pages/ProtocolSip02"));
const CommunityPage = lazy(() => import("./pages/Community"));
const DashboardPage = lazy(() => import("./pages/Dashboard"));
const DocsPage = lazy(() => import("./pages/Docs"));
const KnowledgeVaultPage = lazy(() => import("./pages/KnowledgeVault"));
const NIP19Page = lazy(() => import("./pages/NIP19Page").then(({ NIP19Page }) => ({ default: NIP19Page })));
const NotFound = lazy(() => import("./pages/NotFound"));























export function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/policy" element={<Policy />} />
        <Route path="/about" element={<About />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/explore" element={<Explore />} />
        {/* Ecosystem hub */}
        <Route path="/network" element={<NetworkPage />} />
        <Route path="/build" element={<BuildPage />} />
        <Route path="/build/crawlstr" element={<BuildCrawlstr />} />
        <Route path="/build/indexstr" element={<BuildIndexstr />} />
        <Route path="/build/relay" element={<BuildRelay />} />
        <Route path="/protocol" element={<ProtocolPage />} />
        <Route path="/protocol/sip-01" element={<ProtocolSip01 />} />
        <Route path="/protocol/sip-02" element={<ProtocolSip02 />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/knowledge-vault" element={<KnowledgeVaultPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/docs" element={<DocsPage />} />
        {/* Hidden owner console — not linked in any nav */}
        <Route path="/admin" element={<Admin />} />
        {/* Legacy: instance management moved into Settings */}
        <Route path="/instances" element={<Navigate to="/settings" replace />} />
        {/* NIP-46 mobile signer callback — nostrconnect:// URIs point here */}
        <Route path="/remoteloginsuccess" element={<RemoteLoginSuccess />} />
        {/* NIP-19 route for npub1, note1, naddr1, nevent1, nprofile1 */}
        <Route path="/:nip19" element={<NIP19Page />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
export default AppRouter;
