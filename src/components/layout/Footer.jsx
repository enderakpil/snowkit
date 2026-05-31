import Link from '@docusaurus/Link';
import { BookOpen, Database, LifeBuoy, Layers, Newspaper, Sparkles } from 'lucide-react';

const footerLinks = [
  [
    { label: 'Platform Hub', href: '/dashboard', icon: Layers },
    { label: 'Knowledge Base', href: '/documentation', icon: BookOpen },
  ],
  [
    { label: 'DWH Architecture', href: '/lean-dwh', icon: Database },
    { label: 'AI Innovation Hub', href: '/gen-ai', icon: Sparkles },
  ],
  [
    { label: 'Technical Support', href: '/resources', icon: LifeBuoy },
    { label: 'Official Blog', href: '/blog', icon: Newspaper },
  ],
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto w-full bg-white">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 py-12 md:grid-cols-2 lg:grid-cols-3">
          {footerLinks.map((column) => (
            <div key={column[0].label} className="space-y-6">
              {column.map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.label} to={item.href} className="group flex items-center gap-4 text-[15px] font-medium text-[#2D3748] transition-all duration-300 hover:text-[#0D649A]">
                    <div className="rounded-lg bg-black/5 p-2 transition-colors group-hover:bg-[rgba(13,100,154,0.1)]">
                      <Icon className="h-5 w-5 text-black transition-colors group-hover:text-[#0D649A]" />
                    </div>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-[rgba(15,23,42,0.08)] py-12 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[13px] font-medium text-[#718096] md:justify-start">
            <a href="#" className="transition-colors hover:text-[#0D649A]">Privacy Notice</a>
            <a href="#" className="transition-colors hover:text-[#0D649A]">Site Terms</a>
            <a href="#" className="transition-colors hover:text-[#0D649A]">Cookies Settings</a>
          </div>
          <p className="text-[13px] font-medium text-[#A0AEC0]">© {currentYear} Snowkit Platform. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
