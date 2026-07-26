"use client";

import { usePathname } from "next/navigation";
import { useTheme } from "@/hooks/useTheme";

interface NavbarProps {
  onOpenSidebar: () => void;
}

export function Navbar({ onOpenSidebar }: NavbarProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  // Determine page title
  const getPageTitle = () => {
    switch (pathname) {
      case "/":
        return "Portfolio Overview";
      case "/holdings":
        return "Portfolio Holdings";
      case "/performance":
        return "Performance Analytics";
      case "/risk":
        return "Risk Analytics";
      case "/allocations":
        return "Asset Allocation";
      case "/correlation":
        return "Correlation Analysis";
      case "/attribution":
        return "Attribution Analysis";
      default:
        return "Dashboard";
    }
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 border-b border-border bg-background/80 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-3">
        {/* Toggle Button for mobile */}
        <button
          onClick={onOpenSidebar}
          className="p-2 -ml-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground lg:hidden"
          aria-label="Toggle Sidebar"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          {getPageTitle()}
        </h1>
      </div>


      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl border border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-200"
          aria-label="Toggle Theme"
        >
          {theme === "dark" ? (
            <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9h-1m15.364-3.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.001.001z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>

        {/* Quick notification/action (Optional UI Polish) */}
        <button
          className="hidden sm:flex p-2.5 rounded-xl border border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-200"
          aria-label="Notifications"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>
      </div>
    </header>
  );
}
