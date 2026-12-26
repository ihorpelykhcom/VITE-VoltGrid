import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { ArrowRightIcon, BrandMark } from './ui/BrandMark';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';

const NAV_ITEMS = [
  { label: 'Огляд', to: '/#about', id: 'about' },
  { label: 'Рішення', to: '/#solution', id: 'solution' },
  { label: 'Проєкти', to: '/#projects', id: 'projects' },
  { label: 'Підбір', to: '/#areas', id: 'areas' },
  { label: 'Процес', to: '/#process', id: 'process' },
  { label: 'FAQ', to: '/#faqs', id: 'faqs' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const { pathname } = useLocation();
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (pathname !== '/') return;

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }
        if (visibleMap.size === 0) {
          if (window.scrollY < 320) setActiveId(null);
          return;
        }
        let bestId = '';
        let bestRatio = -1;
        for (const [id, ratio] of visibleMap.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        setActiveId(bestId || null);
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-3 sm:top-4 z-40 pointer-events-none">
      <div className="vg-container">
      <div className="pointer-events-auto w-full h-16 px-4 sm:px-5 rounded-2xl bg-white/94 backdrop-blur-md border border-slate-200/90 shadow-sm flex items-center justify-between gap-4">
        <BrandMark onClick={closeMenu} />

        <nav
          aria-label="Головна навігація"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === '/' && activeId === item.id;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                aria-current={isActive ? 'true' : undefined}
                className={`px-3.5 py-2 rounded-xl no-underline font-medium text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2 ${
                  isActive
                    ? 'bg-brand-soft text-brand-deep font-semibold'
                    : 'text-slate-600 hover:text-ink hover:bg-slate-100/80'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            to="/contact"
            onClick={closeMenu}
            aria-current={pathname === '/contact' ? 'page' : undefined}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl text-sm font-semibold text-white bg-brand hover:bg-brand-hover no-underline whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
          >
            Розрахувати проєкт
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}
              className="size-10 shrink-0 rounded-xl border-slate-200 bg-white text-ink hover:bg-slate-100 lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[min(86vw,22rem)] border-l border-slate-200 bg-white p-6 text-ink lg:hidden"
          >
            <SheetHeader className="border-b border-dashed border-slate-200 pb-4">
              <SheetTitle className="font-display text-base font-semibold text-ink">
                Навігація VoltGrid
              </SheetTitle>
            </SheetHeader>
            <nav
              aria-label="Мобільна навігація"
              className="mt-4 flex flex-col divide-y divide-dashed divide-slate-200"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === '/' && activeId === item.id;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={closeMenu}
                    className={`py-3.5 text-base font-medium no-underline transition-colors ${
                      isActive ? 'text-brand-deep font-semibold' : 'text-slate-700 hover:text-brand'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-auto pt-6">
              <Link
                to="/contact"
                onClick={closeMenu}
                className="inline-flex w-full min-h-12 items-center justify-center gap-2 rounded-xl bg-brand hover:bg-brand-hover px-5 text-sm font-semibold text-white no-underline transition-colors"
              >
                Розрахувати проєкт
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
      </div>
    </header>
  );
}
