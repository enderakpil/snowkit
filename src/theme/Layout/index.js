import clsx from "clsx";
import ErrorBoundary from "@docusaurus/ErrorBoundary";
import { useLocation } from "@docusaurus/router";
import {
  PageMetadata,
  SkipToContentFallbackId,
  ThemeClassNames,
} from "@docusaurus/theme-common";
import SkipToContent from "@theme/SkipToContent";
import AnnouncementBar from "@theme/AnnouncementBar";
import LayoutProvider from "@theme/Layout/Provider";
import ErrorPageContent from "@theme/ErrorPageContent";
import Navbar from "../../components/layout/Navbar";
import AppSidebar from "../../components/layout/AppSidebar";
import Footer from "../../components/layout/Footer";

export default function Layout({
  children,
  title,
  description,
  noFooter,
  wrapperClassName,
}) {
  const location = useLocation();
  const isDashboard = location.pathname === "/dashboard";
  const isHome = location.pathname === "/";

  return (
    <LayoutProvider>
      <PageMetadata title={title} description={description} />
      <SkipToContent />
      <AnnouncementBar />
      <div className="sk-shell">
        <Navbar />
        <div className="sk-shell-body">
          {!isDashboard ? <AppSidebar /> : null}
          <main
            id={SkipToContentFallbackId}
            className={clsx(
              ThemeClassNames.layout.main.container,
              ThemeClassNames.wrapper.main,
              "sk-main",
              isDashboard && "w-full",
              wrapperClassName,
            )}
          >
            <div
              className={clsx(
                "sk-main-inner",
                isHome ? "sk-page-full" : "sk-page",
              )}
            >
              <ErrorBoundary
                fallback={(params) => <ErrorPageContent {...params} />}
              >
                {children}
              </ErrorBoundary>
            </div>
            {!isHome && !noFooter ? <Footer /> : null}
          </main>
        </div>
      </div>
    </LayoutProvider>
  );
}
