import { Link } from 'react-router-dom';
import { PROJECTS, SOLUTIONS, type ProjectItem } from '../../data/voltgrid';
import { ArrowRightIcon } from '../ui/BrandMark';

interface SolutionsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SolutionsSection({ onSelectProject }: SolutionsSectionProps) {
  return (
    <>
      <section id="solution" className="vg-container vg-section">
        <div className="mb-10 sm:mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <h2 className="m-0 font-display font-semibold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight text-ink">
              Рішення під ваш трафік і вільну потужність
            </h2>
          </div>
          <p className="m-0 lg:col-span-5 text-slate-600 text-sm sm:text-base leading-relaxed">
            Від швидкісних DC-комплексів 60–160 кВт для ТРЦ і АЗК до керованих AC-паркінгів ЖК із
            динамічним балансуванням.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-white border border-dashed border-slate-300 rounded-2xl overflow-hidden">
          {SOLUTIONS.map((solution, idx) => {
            const dividerClasses = [
              idx < SOLUTIONS.length - 1 ? 'border-b' : 'border-b-0',
              idx < 4 ? 'sm:border-b' : 'sm:border-b-0',
              idx % 2 === 0 ? 'sm:border-r' : 'sm:border-r-0',
              idx < 3 ? 'lg:border-b' : 'lg:border-b-0',
              idx % 3 !== 2 ? 'lg:border-r' : 'lg:border-r-0',
            ].join(' ');

            return (
              <Link
                key={solution.title}
                to={`/contact?service=${encodeURIComponent(solution.serviceSlug)}`}
                className={`group border-dashed border-slate-300 bg-white no-underline text-ink flex flex-col justify-between transition-colors duration-150 hover:bg-[#f7faf9] focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-[-2px] ${dividerClasses}`}
              >
                <div>
                  <div className="aspect-[16/10] bg-white border-b border-dashed border-slate-200 overflow-hidden">
                    <img
                      alt={solution.alt}
                      src={solution.image}
                      className="block w-full h-full object-cover mix-blend-multiply brightness-[1.06] contrast-[1.08] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <h3 className="m-0 font-display font-semibold text-xl leading-snug tracking-tight text-ink mb-2.5">
                      {solution.title}
                    </h3>
                    <p className="m-0 text-slate-600 text-sm leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 sm:px-7 py-4 border-t border-dashed border-slate-200 flex items-center justify-between text-sm font-semibold text-ink group-hover:text-brand-deep transition-colors">
                  <span>{solution.ctaLabel}</span>
                  <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section
        id="projects"
        className="bg-white rounded-[32px] sm:rounded-[40px] border-y border-slate-200/80"
      >
        <div className="vg-container vg-section">
          <div className="mb-10 sm:mb-12 max-w-2xl">
            <h2 className="m-0 font-display font-semibold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight text-ink">
              Як можуть виглядати зарядні рішення
            </h2>
            <p className="m-0 mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              Приклади конфігурацій для бізнесу, житлових комплексів і приватних будинків.
              Натисніть на картку, щоб відкрити деталі.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PROJECTS.map((project) => (
              <button
                key={project.title}
                type="button"
                aria-label={`Переглянути проєкт: ${project.title}`}
                onClick={() => onSelectProject(project)}
                className="group relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-slate-200 bg-ink p-0 text-left text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
              >
                <img
                  alt={project.title}
                  src={project.image}
                  className="block w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#070d10]/88 via-[#070d10]/25 to-transparent flex flex-col justify-end p-6 sm:p-7">
                  <strong className="font-display font-semibold text-xl sm:text-2xl leading-snug tracking-tight text-white mb-1.5">
                    {project.title}
                  </strong>
                  <span className="text-slate-200 text-sm leading-relaxed max-w-lg">
                    {project.description}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
