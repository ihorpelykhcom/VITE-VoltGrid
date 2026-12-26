import { Link } from 'react-router-dom';
import { PROCESS_STEPS } from '../../data/voltgrid';
import { ArrowRightIcon } from '../ui/BrandMark';

export function ProcessSection() {
  return (
    <section id="process" className="vg-container vg-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div>
            <h2 className="m-0 font-display font-semibold text-3xl sm:text-4xl leading-[1.1] tracking-tight text-ink">
              Від задачі до плану запуску за 4 кроки
            </h2>
            <p className="m-0 mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              План запуску враховує потужність мережі, вимоги до обладнання, погодження та подальше
              обслуговування.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white flex flex-col">
            <img
              alt="Інженери налаштовують зарядну станцію поруч із розподільною шафою у критому паркінгу ЖК"
              src="/assets/home/process-solar-installers.webp"
              className="block w-full aspect-[16/10] object-cover object-center"
              loading="lazy"
            />
            <div className="p-5 flex items-center justify-between gap-4 border-t border-dashed border-slate-200">
              <div>
                <p className="m-0 font-semibold text-sm text-ink">Оцінка потужності</p>
                <p className="m-0 text-xs text-slate-500 mt-0.5">
                  Попередній розрахунок до виїзду інженера
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-brand hover:bg-brand-hover px-4 text-xs sm:text-sm font-semibold text-white no-underline whitespace-nowrap transition-colors"
              >
                Запит
                <ArrowRightIcon className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 bg-white border border-dashed border-slate-300 rounded-2xl overflow-hidden h-full">
          {PROCESS_STEPS.map((step, idx) => {
            const dividerClasses = [
              idx < 3 ? 'border-b' : 'border-b-0',
              idx < 2 ? 'sm:border-b' : 'sm:border-b-0',
              idx % 2 === 0 ? 'sm:border-r' : 'sm:border-r-0',
            ].join(' ');

            return (
              <article
                key={step.number}
                className={`p-6 sm:p-7 flex flex-col gap-5 border-dashed border-slate-300 ${dividerClasses}`}
              >
                <div className="flex items-center justify-between pb-4 border-b border-dashed border-slate-200">
                  <span className="font-mono text-sm font-semibold text-brand-deep tabular-nums">
                    Крок {step.number}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {step.number} / 04
                  </span>
                </div>
                <div>
                  <h3 className="m-0 font-display font-semibold text-xl leading-snug text-ink mb-3">
                    {step.title}
                  </h3>
                  <ul className="p-0 m-0 list-none text-slate-600 space-y-2 text-sm leading-relaxed">
                    {step.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="text-brand font-bold leading-5 shrink-0"
                        >
                          ·
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
