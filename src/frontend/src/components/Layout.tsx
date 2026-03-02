import { useLanguage } from "@/contexts/LanguageContext";
import {
  Bug,
  Home,
  IndianRupee,
  MessageCircle,
  Settings,
  Tractor,
  TrendingUp,
  Users,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { Header } from "./Header";

interface NavItem {
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  labelKey: string;
}

const NAV_ITEMS: NavItem[] = [
  { to: "/", icon: Home, labelKey: "nav.home" },
  { to: "/disease", icon: Bug, labelKey: "nav.disease" },
  { to: "/expenses", icon: IndianRupee, labelKey: "nav.expenses" },
  { to: "/rental", icon: Tractor, labelKey: "nav.rental" },
  { to: "/market", icon: TrendingUp, labelKey: "nav.market" },
  { to: "/chatbot", icon: MessageCircle, labelKey: "nav.chatbot" },
  { to: "/family", icon: Users, labelKey: "nav.family" },
  { to: "/settings", icon: Settings, labelKey: "nav.settings" },
];

// Bottom nav shows first 5 items on mobile
const BOTTOM_NAV_ITEMS = NAV_ITEMS.slice(0, 5);

export function Layout({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="flex flex-1">
        {/* Sidebar - desktop only */}
        <aside className="hidden md:flex flex-col w-56 shrink-0 bg-sidebar border-r border-sidebar-border min-h-full">
          <nav className="flex-1 p-3 space-y-1 pt-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-kisan"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      className={`w-4.5 h-4.5 shrink-0 ${isActive ? "text-primary-foreground" : "text-sidebar-foreground/70"}`}
                    />
                    <span className="truncate">{t(item.labelKey)}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Footer credit in sidebar */}
          <div className="p-3 border-t border-sidebar-border">
            <p className="text-xs text-sidebar-foreground/50 text-center">
              © {new Date().getFullYear()} Built with{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-auto pb-20 md:pb-0">
          <div className="max-w-4xl mx-auto px-4 py-5">{children}</div>
        </main>
      </div>

      {/* Bottom navigation - mobile only */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border md:hidden z-40 bottom-nav-safe">
        <div className="grid grid-cols-5 h-16">
          {BOTTOM_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 py-2 transition-colors ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={`w-5 h-5 ${isActive ? "text-primary" : "text-muted-foreground"}`}
                  />
                  <span className="text-[10px] font-medium leading-tight truncate max-w-[56px] text-center">
                    {t(item.labelKey)}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
