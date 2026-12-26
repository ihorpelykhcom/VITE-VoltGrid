import { Link } from 'react-router-dom';
import { STATS_ITEMS, TRUST_ITEMS } from '../../data/voltgrid';
import { ArrowRightIcon } from '../ui/BrandMark';
import { VoltIcon } from '../ui/VoltIcon';

export function HeroSection() {
  return (
    <>
      <section
        id="hero"
        className="relative flex flex-col justify-between min-h-[84svh] lg:min-h-[86svh] bg-ink text-white overflow-hidden rounded-b-[32px] sm:rounded-b-[40px]"
      >
        <img
          alt="Сучасний будинок у вечірніх сутінках із двома зарядними станціями та електромобілем"
          src="/assets/home/hero-charging-bg.webp"
          className="absolute inset-0 w-full h-full object-cover object-[center_55%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070d10]/88 via-[#070d10]/52 to-[#070d10]/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#070d10]/80 to-transparent"
        />

        <div className="vg-container relative z-10 flex flex-1 items-center pt-24 sm:pt-28 pb-8 sm:pb-10">
          <div className="max-w-2xl xl:max-w-[44rem]">
            <h1 className="m-0 font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-[4.15rem] leading-[1.05] tracking-[-0.03em] text-white">
              Зарядна інфраструктура для бізнесу та житла
            </h1>

            <p className="m-0 mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-200">
              AC- та DC-зарядні станції, облік сесій і динамічне балансування навантаження для
              паркінгів ЖК, бізнес-центрів та комерційних локацій.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex h-13 items-center justify-center gap-2.5 px-6 rounded-xl font-semibold text-sm sm:text-base text-white bg-brand hover:bg-brand-hover no-underline whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand-light focus-visible:outline-offset-2"
              >
                Розрахувати проєкт
                <ArrowRightIcon className="size-4" />
              </Link>
              <Link
                to="/#areas"
                className="inline-flex h-13 items-center justify-center px-6 rounded-xl font-semibold text-sm sm:text-base text-ink bg-white hover:bg-slate-100 no-underline whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
              >
                Підібрати конфігурацію
              </Link>
            </div>

            <p className="m-0 mt-8 font-mono text-xs sm:text-[13px] text-slate-300">
              AC 7–22 кВт · DC 60–160 кВт · Сумісність з OCPP · Керування навантаженням
            </p>
          </div>
        </div>

        <div className="relative z-10 border-t border-white/15 bg-[#070d10]/65 backdrop-blur-md">
          <div className="vg-container">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-dashed divide-white/20">
              {STATS_ITEMS.map((stat, idx) => (
                <div
                  key={stat.title}
                  className={`py-5 sm:py-6 ${idx > 0 ? 'sm:pl-7' : ''} ${idx < 2 ? 'sm:pr-6' : ''}`}
                >
                  <strong className="block font-mono font-semibold tabular-nums text-2xl sm:text-3xl leading-none text-white">
                    {stat.value}
                    <span className="text-brand-light">{stat.suffix}</span>
                  </strong>
                  <span className="mt-1.5 block text-xs sm:text-sm text-slate-300">
                    {stat.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="vg-container py-8 sm:py-10">
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 overflow-hidden">
          {TRUST_ITEMS.map((item, idx) => {
            const dividerClasses = [
              idx < 4 ? 'border-b' : 'border-b-0',
              idx % 2 === 0 ? 'border-r' : 'border-r-0',
              idx < 3 ? 'sm:border-b' : 'sm:border-b-0',
              idx % 3 !== 2 ? 'sm:border-r' : 'sm:border-r-0',
              'lg:border-b-0',
              idx < 5 ? 'lg:border-r' : 'lg:border-r-0',
            ].join(' ');

            return (
              <div
                key={item.label}
                className={`flex items-center gap-3 px-4 py-4 sm:px-5 border-dashed border-slate-300 ${dividerClasses}`}
              >
                <span
                  aria-hidden="true"
                  className="inline-grid place-items-center shrink-0 size-8 rounded-lg bg-brand-soft text-brand-deep"
                >
                  <VoltIcon icon={item.icon} className="size-4" />
                </span>
                <span className="text-xs sm:text-[13px] font-medium leading-snug text-ink">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
