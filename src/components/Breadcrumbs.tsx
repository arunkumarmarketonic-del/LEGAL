import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] mb-6">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
              {item.path && !isLast ? (
                <button
                  type="button"
                  onClick={() => onNavigate(item.path!)}
                  className="hover:text-[#101F35] transition-colors underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#B99A5B]"
                >
                  {item.label}
                </button>
              ) : (
                <span className={isLast ? 'text-[#101F35] font-medium' : ''}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
