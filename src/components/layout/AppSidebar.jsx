import { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import { ChevronDown } from 'lucide-react';
import { useLocation } from '@docusaurus/router';
import { navigationConfig } from '../../lib/navigation';

function SidebarItemNode({ item, depth = 0 }) {
  const location = useLocation();
  const hasChildren = Boolean(item.items?.length);

  const isItemActive = (path) => (path === '/' ? location.pathname === '/' : location.pathname === path);
  const isChildActive = (items) => items.some((sub) => isItemActive(sub.path) || (sub.items && isChildActive(sub.items)));
  const isActive = isItemActive(item.path) || (hasChildren && isChildActive(item.items));
  const exactActive = isItemActive(item.path);

  const [isOpen, setIsOpen] = useState(isActive);

  useEffect(() => {
    if (isActive) {
      setIsOpen(true);
    }
  }, [isActive]);

  const indent = depth > 0 ? 'pl-5' : '';
  const baseClasses = `flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-all duration-200 ${indent}`;
  const stateClasses = exactActive
    ? 'border border-[rgba(15,23,42,0.12)] bg-white font-bold text-[#0D649A] shadow-sm'
    : isActive && !exactActive
      ? 'bg-white/60 font-bold text-[#0D649A]'
      : 'text-[rgba(13,100,154,0.8)] hover:bg-[rgba(15,23,42,0.04)] hover:text-[#0D649A]';

  if (hasChildren) {
    return (
      <li className="mb-1">
        <button type="button" onClick={() => setIsOpen(!isOpen)} className={`${baseClasses} ${stateClasses}`}>
          <span>{item.title}</span>
          <ChevronDown className={`h-4 w-4 text-[rgba(13,100,154,0.6)] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        <div className={`overflow-hidden transition-all duration-200 ${isOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <ul className="my-1 space-y-1">
            {item.items.map((subItem) => <SidebarItemNode key={subItem.path} item={subItem} depth={depth + 1} />)}
          </ul>
        </div>
      </li>
    );
  }

  return (
    <li>
      <Link to={item.path} className={`${baseClasses} ${stateClasses}`}>
        <span className="truncate">{item.title}</span>
      </Link>
    </li>
  );
}

export default function AppSidebar() {
  return (
    <aside className="sticky top-[72px] hidden h-[calc(100vh-72px)] w-[300px] shrink-0 border-r border-[rgba(15,23,42,0.08)] bg-[var(--ifm-background-color)] lg:flex">
      <nav className="sk-scrollbar flex-1 overflow-y-auto px-4 py-8">
        {navigationConfig.map((section) => (
          <div key={section.title} className="mb-10 last:mb-0">
            <div className="mb-4 flex items-center gap-2 px-3">
              <p className="text-[14px] font-bold uppercase tracking-wider text-[#12395B]">{section.title}</p>
            </div>
            <ul className="space-y-[2px]">
              {section.items.map((item) => <SidebarItemNode key={item.path} item={item} />)}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
