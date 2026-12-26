import { AtSign, Camera, UsersRound } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRightIcon, BrandMark } from './ui/BrandMark';

const QUICK_LINKS = [
  { label: 'Огляд рішень', to: '/#about' },
  { label: 'Рішення AC / DC', to: '/#solution' },
  { label: 'Реалізовані приклади', to: '/#projects' },
  { label: 'Етапи запуску', to: '/#process' },
  { label: 'Контакти', to: '/contact' },
];

const SOCIAL_LINKS = [
  { label: 'X', href: 'https://x.com/', Icon: AtSign },
  { label: 'Facebook', href: 'https://facebook.com/', Icon: UsersRound },
  { label: 'Instagram', href: 'https://instagram.com/', Icon: Camera },
];

export function Footer() {
  const { pathname } = useLocation();
  const isContact = pathname === '/contact';

  return (
    <footer className="bg-ink text-white rounded-t-[32px] sm:rounded-t-[40px] mt-6">
      <div className="vg-container pt-14 sm:pt-20 pb-10">
        {!isContact && (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 sm:pb-16 border-b border-white/12">
            <div className="max-w-2xl">
              <h2 className="m-0 font-display font-semibold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight text-white">
                Підберемо зарядну інфраструктуру під ваш об’єкт
              </h2>
              <p className="m-0 mt-4 text-sm sm:text-base leading-relaxed text-slate-300 max-w-xl">
                AC- та DC-станції, динамічне балансування потужності та програмний облік для
                житлових комплексів, бізнес-центрів і автопарків.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2.5 h-13 px-6 rounded-xl font-semibold text-sm sm:text-base text-white bg-brand hover:bg-brand-hover no-underline whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand-light focus-visible:outline-offset-2"
            >
              Заповнити форму
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-12 sm:py-14">
          <div className="sm:col-span-2">
            <BrandMark tone="light" className="mb-5" />
            <p className="m-0 text-slate-400 text-sm sm:text-base leading-relaxed max-w-sm">
              Рішення зарядної інфраструктури для комерційних об’єктів, житлових комплексів і
              приватних будинків.
            </p>
            <div className="flex gap-3 mt-6">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  aria-label={item.label}
                  href={item.href}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="grid size-10 place-items-center rounded-xl border border-white/15 text-slate-300 hover:border-brand-light hover:text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand-light focus-visible:outline-offset-2"
                >
                  <item.Icon aria-hidden="true" className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="m-0 font-display font-semibold text-base text-white mb-4">
              Швидкі посилання
            </h3>
            <ul className="space-y-2.5 list-none p-0 m-0">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-400 hover:text-white no-underline text-sm transition-colors duration-150"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="m-0 font-display font-semibold text-base text-white mb-4">
              Локація
            </h3>
            <div className="space-y-2.5 text-sm text-slate-400">
              <p className="m-0">Київ, Україна</p>
              <p className="m-0 font-mono text-xs text-slate-500">
                AC 7–22 кВт · DC 60–160 кВт · OCPP
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p className="m-0">© 2026 VoltGrid. Усі права захищено.</p>
          <p className="m-0">Зарядна інфраструктура для бізнесу та житла</p>
        </div>
      </div>
    </footer>
  );
}
