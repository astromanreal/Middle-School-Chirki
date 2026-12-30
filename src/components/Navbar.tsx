import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {NAV_ITEMS, type PageId, SCHOOL_INFO} from '../data/schoolData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({activePage, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3DBCD] bg-[#FAF8F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="font-serif text-xl font-bold tracking-tight text-[#0F2744] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {SCHOOL_INFO.shortName}
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#485466]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-active={isActive}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                className={`nav-link-underline whitespace-nowrap shrink-0 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  isActive ? 'text-[#0F2744] font-semibold' : 'hover:text-[#0F2744]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className={`hidden md:inline-flex items-center justify-center rounded-sm px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
              activePage === 'contact'
                ? 'bg-[#C88A1E] text-[#09192D]'
                : 'bg-[#0F2744] text-[#FAF8F4] hover:bg-[#17365D]'
            }`}
          >
            Contact
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#0F2744] hover:bg-[#F2EDE4] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#E3DBCD] bg-[#FAF8F4] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleSelect('home');
              }}
              className={`rounded-sm px-3 py-2.5 text-sm font-medium transition-colors ${
                activePage === 'home'
                  ? 'bg-[#F2EDE4] text-[#0F2744] font-semibold'
                  : 'text-[#485466] hover:bg-[#F2EDE4] hover:text-[#0F2744]'
              }`}
            >
              Home
            </a>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                className={`rounded-sm px-3 py-2.5 text-sm font-medium transition-colors ${
                  activePage === item.id
                    ? 'bg-[#F2EDE4] text-[#0F2744] font-semibold'
                    : 'text-[#485466] hover:bg-[#F2EDE4] hover:text-[#0F2744]'
                }`}
              >
                {item.fullLabel}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleSelect('contact')}
              className="mt-2 inline-flex w-full items-center justify-center rounded-sm bg-[#0F2744] px-4 py-2.5 text-sm font-semibold text-[#FAF8F4] hover:bg-[#17365D] cursor-pointer"
            >
              Location &amp; Contact
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
