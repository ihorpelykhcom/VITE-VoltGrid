import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAQS } from '../../data/voltgrid';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';
import { ArrowRightIcon } from '../ui/BrandMark';

export function FaqSection() {
  return (
    <section id="faqs" className="vg-container vg-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <h2 className="m-0 font-display font-semibold text-3xl sm:text-4xl leading-tight tracking-tight text-ink">
            Технічні та фінансові деталі
          </h2>
          <p className="m-0 mt-4 mb-8 text-slate-600 text-sm sm:text-base leading-relaxed">
            Загальні відомості про типи заряджання, керування навантаженням і можливості системи.
          </p>

          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-6">
            <h3 className="m-0 font-display font-semibold text-lg text-ink mb-2">
              Потрібна консультація?
            </h3>
            <p className="m-0 text-slate-600 text-sm leading-relaxed mb-5">
              Залиште параметри локації — допоможемо підібрати AC або DC конфігурацію.
            </p>
            <Link
              to="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand hover:bg-brand-hover px-5 text-sm font-semibold text-white no-underline transition-colors"
            >
              Заповнити форму
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </div>

        <Accordion
          type="single"
          collapsible
          className="lg:col-span-7 bg-white border border-dashed border-slate-300 rounded-2xl px-6 divide-y divide-dashed divide-slate-200"
        >
          {FAQS.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`faq-${index}`}
              className="border-b-0"
            >
              <AccordionTrigger className="py-5 gap-4 text-left text-sm sm:text-base font-semibold text-ink no-underline hover:no-underline hover:text-brand-deep [&_[data-slot=accordion-trigger-icon]]:hidden">
                <span className="flex items-baseline gap-3.5">
                  <span className="font-mono text-xs text-brand-deep shrink-0">
                    0{index + 1}
                  </span>
                  <span>{faq.question}</span>
                </span>
                <Plus
                  aria-hidden="true"
                  className="size-5 shrink-0 text-slate-400 transition-transform duration-200 group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:text-brand-deep"
                />
              </AccordionTrigger>
              <AccordionContent className="pb-5 pl-8 pr-4 text-sm sm:text-base leading-relaxed text-slate-600">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
