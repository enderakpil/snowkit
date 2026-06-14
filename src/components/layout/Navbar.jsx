import { Bell, Search } from "lucide-react";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import { navLinks } from "../../lib/navigation";

export default function Navbar() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 flex h-[72px] items-center border-b border-[rgba(15,23,42,0.08)] bg-white/85 px-6 backdrop-blur-xl lg:px-10">
      {" "}
      <div className="flex w-full items-center">
        <Link to="/" className="z-10 flex shrink-0 items-center gap-2.5">
          <img
            src="/img/logo.png"
            alt="Snowkit"
            className="h-32 w-32 object-contain"
          />
        </Link>

        <nav className="absolute left-1/2 top-1/2 z-0 hidden h-full -translate-x-1/2 -translate-y-1/2 items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.path === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(link.path);

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-2 text-[15px] font-medium whitespace-nowrap transition-all ${isActive ? "text-[#0D649A] after:absolute after:bottom-[-25px] after:left-0 after:h-[2px] after:w-full after:bg-[#0D649A]" : "text-[var(--ifm-color-emphasis-600)] hover:text-[var(--ifm-color-emphasis-900)]"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto z-10 flex items-center gap-4">
          <div className="hidden w-[240px] items-center rounded-xl bg-[rgba(15,23,42,0.04)] px-4 py-2.5 transition-all focus-within:ring-2 focus-within:ring-[rgba(13,100,154,0.2)] md:flex">
            <Search className="mr-2.5 h-4 w-4 text-[var(--ifm-color-emphasis-500)]" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-transparent text-[14px] font-medium outline-none placeholder:text-[var(--ifm-color-emphasis-500)]"
            />
          </div>

          <button className="rounded-full p-2.5 text-[var(--ifm-color-emphasis-500)] transition-colors hover:bg-[rgba(15,23,42,0.05)]">
            <Bell className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-[rgba(15,23,42,0.08)] bg-[rgba(15,23,42,0.04)] shadow-sm transition-colors hover:border-[rgba(13,100,154,0.35)]">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=475569"
                alt="Profile"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
