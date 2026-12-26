import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import {
  BRANDS,
  OVERVIEW_DEFAULT,
  PLATFORM_CAPABILITIES,
  PROJECTS,
} from '../../data/voltgrid';
import { Button } from '../ui/button';
import { VoltIcon } from '../ui/VoltIcon';

export function AboutSection() {
  const [reelIndex, setReelIndex] = useState<number | null>(null);

  const currentOverview =
    reelIndex === null
      ? {
          ...OVERVIEW_DEFAULT,
          description:
            'Інженерна панель моніторингу показує поточне навантаження, активні сесії заряджання та стан кожної точки в реальному часі.',
        }
      : {
          image: PROJECTS[reelIndex].image,
          alt: PROJECTS[reelIndex].title,
          date: OVERVIEW_DEFAULT.date,
          title: PROJECTS[reelIndex].title,
          description: PROJECTS[reelIndex].description,
          category: 'EV-проєкти',
        };

  const overviewCounter =
    reelIndex === null
      ? `01 / ${String(PROJECTS.length + 1).padStart(2, '0')}`
      : `${String(reelIndex + 2).padStart(2, '0')} / ${String(PROJECTS.length + 1).padStart(2, '0')}`;

  const handleReelStep = (step: -1 | 1) => {
    setReelIndex((prev) => {
      if (prev === null) {
        return step === 1 ? 0 : PROJECTS.length - 1;
      }
      const next = prev + step;
      if (next < 0 || next >= PROJECTS.length) return null;
      return next;
    });
  };

  return (
    <section
      id="about"
      className="bg-white rounded-[32px] sm:rounded-[40px] border-y border-slate-200/80"
    >
      <div className="vg-container vg-section">
        <div className="mb-10 sm:mb-12 grid grid-cols-1 lg:grid-cols-12 lg:items-end gap-6 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="m-0 font-display font-semibold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight text-ink">
              Можливості заряджання для різних типів локацій
            </h2>
          </div>
          <p className="m-0 lg:col-span-5 text-slate-600 text-sm sm:text-base leading-relaxed">
            Зарядні рішення для житлових і комерційних об’єктів. Конфігурацію визначають за
            потужністю мережі, кількістю точок та режимом використання.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-dashed border-slate-300 bg-canvas items-stretch">
          <div className="lg:col-span-8 bg-[#e9eeec] flex items-center justify-center">
            <div className="w-full overflow-hidden aspect-[16/10]">
              <img
                alt={currentOverview.alt}
                src={currentOverview.image}
                className="block w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-4 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-dashed border-slate-300">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-500 mb-4 tabular-nums">
                <span className="text-brand-deep font-semibold">{overviewCounter}</span>
                <span aria-hidden="true">/</span>
                <span>{currentOverview.category}</span>
                <span aria-hidden="true">/</span>
                <span>{currentOverview.date}</span>
              </div>
              <h3 className="m-0 font-display font-semibold text-2xl sm:text-[1.75rem] leading-snug tracking-tight text-ink">
                {currentOverview.title}
              </h3>
              <p className="m-0 mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                {currentOverview.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-dashed border-slate-300 gap-4">
              <span className="text-xs font-medium text-slate-500">Гортайте локації</span>
              <div className="flex gap-2 shrink-0">
                <Button
                  variant="outline"
                  type="button"
                  aria-label="Попередній слайд огляду"
                  onClick={() => handleReelStep(-1)}
                  className="size-11 rounded-xl border-slate-300 bg-white text-ink hover:bg-slate-100 cursor-pointer"
                >
                  <ArrowLeft aria-hidden="true" className="size-5" />
                </Button>
                <Button
                  variant="default"
                  type="button"
                  aria-label="Наступний слайд огляду"
                  onClick={() => handleReelStep(1)}
                  className="size-11 rounded-xl bg-brand text-white hover:bg-brand-hover cursor-pointer"
                >
                  <ArrowRight aria-hidden="true" className="size-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 border border-dashed border-slate-300 rounded-2xl overflow-hidden bg-canvas">
          {PLATFORM_CAPABILITIES.map((item, idx) => (
            <article
              key={item.title}
              className={`p-6 sm:p-7 border-dashed border-slate-300 ${idx < 2 ? 'border-b md:border-b-0 md:border-r' : ''}`}
            >
              <div className="font-mono font-semibold text-2xl sm:text-3xl leading-none tracking-tight text-ink mb-4">
                {item.value}
                <span className="text-brand-deep text-lg sm:text-xl font-medium">
                  {item.suffix}
                </span>
              </div>
              <h3 className="m-0 font-display font-semibold text-lg leading-snug text-ink mb-2">
                {item.title}
              </h3>
              <p className="m-0 text-slate-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-dashed border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <span className="text-sm font-medium text-slate-500">Обладнання та протоколи</span>
          <div className="flex items-center flex-wrap gap-x-6 gap-y-3">
            {BRANDS.map((brand) => (
              <span
                key={brand.name}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-700"
              >
                <VoltIcon icon={brand.icon} className="size-4 text-brand-deep" />
                {brand.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
