import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SCENARIOS } from '../../data/voltgrid';
import { ArrowRightIcon } from '../ui/BrandMark';
import { Button } from '../ui/button';

export function ScenariosSection() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const currentScenario = SCENARIOS[scenarioIndex];
  const scenarioCounter = `${String(scenarioIndex + 1).padStart(2, '0')} / ${String(
    SCENARIOS.length,
  ).padStart(2, '0')}`;

  return (
    <section className="bg-white rounded-[32px] sm:rounded-[40px] border-y border-slate-200/80">
      <div className="vg-container vg-section">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="m-0 font-display font-semibold text-3xl sm:text-4xl leading-tight tracking-tight text-ink">
              П’ять типових задач для зарядної інфраструктури
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-xs text-slate-500 mr-2 tabular-nums">
              {scenarioCounter}
            </span>
            <Button
              variant="outline"
              type="button"
              aria-label="Попередній сценарій"
              onClick={() =>
                setScenarioIndex(
                  (prev) => (prev - 1 + SCENARIOS.length) % SCENARIOS.length,
                )
              }
              className="size-10 rounded-xl border-slate-300 bg-white text-ink hover:bg-slate-100 cursor-pointer"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Button>
            <Button
              variant="default"
              type="button"
              aria-label="Наступний сценарій"
              onClick={() =>
                setScenarioIndex((prev) => (prev + 1) % SCENARIOS.length)
              }
              className="size-10 rounded-xl bg-brand hover:bg-brand-hover text-white cursor-pointer"
            >
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </div>

        <div
          aria-label="Варіанти зарядної інфраструктури"
          className="border border-dashed border-slate-300 rounded-2xl overflow-hidden bg-canvas"
        >
          <div
            role="tablist"
            aria-label="Оберіть сценарій"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-b border-dashed border-slate-300 bg-white"
          >
            {SCENARIOS.map((item, idx) => {
              const active = idx === scenarioIndex;
              return (
                <button
                  key={item.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setScenarioIndex(idx)}
                  className={`p-4 sm:p-5 text-left transition-colors cursor-pointer border-dashed border-slate-300 ${
                    idx < SCENARIOS.length - 1 ? 'border-b lg:border-b-0 lg:border-r' : ''
                  } ${
                    active
                      ? 'bg-brand-soft text-brand-deep'
                      : 'bg-white text-slate-600 hover:bg-canvas hover:text-ink'
                  }`}
                >
                  <span className="block font-mono text-xs mb-1 tabular-nums opacity-80">
                    {item.number}
                  </span>
                  <span className="block text-sm font-semibold leading-snug">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <h3
                  id="review-name"
                  className="m-0 font-display font-semibold text-2xl sm:text-3xl leading-tight tracking-tight text-ink mb-4"
                >
                  {currentScenario.title}
                </h3>
                <p
                  id="review-quote"
                  className="m-0 text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl"
                >
                  {currentScenario.summary}
                </p>
              </div>

              <div>
                <Link
                  to={`/contact?config=${encodeURIComponent(`Сценарій: ${currentScenario.title} (${currentScenario.format}).`)}`}
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand hover:bg-brand-hover px-5 text-sm font-semibold text-white no-underline transition-colors"
                >
                  Обговорити сценарій
                  <ArrowRightIcon className="size-4" />
                </Link>
              </div>
            </div>

            <dl className="m-0 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-dashed border-slate-300 bg-white divide-y divide-dashed divide-slate-200">
              <div className="p-6 sm:px-8 flex flex-col gap-1">
                <dt className="text-xs font-medium text-slate-500">Формат станцій</dt>
                <dd className="m-0 font-mono text-lg font-semibold text-brand-deep">
                  {currentScenario.format}
                </dd>
              </div>
              <div className="p-6 sm:px-8 flex flex-col gap-1">
                <dt className="text-xs font-medium text-slate-500">Керування та облік</dt>
                <dd className="m-0 text-base font-semibold text-ink">
                  {currentScenario.control}
                </dd>
              </div>
              <div className="p-6 sm:px-8 flex flex-col gap-1">
                <dt className="text-xs font-medium text-slate-500">Ключова задача</dt>
                <dd className="m-0 text-base font-semibold text-ink">
                  {currentScenario.focus}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
