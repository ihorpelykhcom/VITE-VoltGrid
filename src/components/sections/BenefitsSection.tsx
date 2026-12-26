import { Plus } from 'lucide-react';
import { BENEFITS } from '../../data/voltgrid';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';
import { VoltIcon } from '../ui/VoltIcon';

export function BenefitsSection() {
  return (
    <section className="vg-container vg-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-6">
          <h2 className="m-0 mb-8 font-display font-semibold text-3xl sm:text-4xl leading-[1.1] tracking-tight text-ink">
            Практичний стандарт експлуатації
          </h2>

          <Accordion
            type="single"
            collapsible
            defaultValue="benefit-0"
            className="bg-white border border-dashed border-slate-300 rounded-2xl px-6 divide-y divide-dashed divide-slate-200"
          >
            {BENEFITS.map((benefit, index) => (
              <AccordionItem
                key={benefit.title}
                value={`benefit-${index}`}
                className="border-b-0"
              >
                <AccordionTrigger className="py-5 gap-4 text-left text-base font-semibold text-ink no-underline hover:no-underline hover:text-brand-deep [&_[data-slot=accordion-trigger-icon]]:hidden">
                  <span className="flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="grid place-items-center size-9 rounded-lg bg-brand-soft text-brand-deep shrink-0"
                    >
                      <VoltIcon icon={benefit.icon} className="size-4" />
                    </span>
                    <span>{benefit.title}</span>
                  </span>
                  <Plus
                    aria-hidden="true"
                    className="size-5 shrink-0 text-slate-400 transition-transform duration-200 group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:text-brand-deep"
                  />
                </AccordionTrigger>
                <AccordionContent className="pb-5 pl-12 pr-4 text-sm sm:text-base leading-relaxed text-slate-600">
                  {benefit.description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <img
            alt="Менеджерка з планшетом біля зарядних станцій під навісом паркінгу"
            src="/assets/home/benefits-rooftop-tablet.webp"
            className="block w-full aspect-[4/5] object-cover object-top max-h-[42rem]"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
