import { useEffect, useState } from 'react';
import { ChargingConfigurator } from '../components/ChargingConfigurator';
import { Layout } from '../components/Layout';
import { ProjectDialog } from '../components/ProjectDialog';
import { AboutSection } from '../components/sections/AboutSection';
import { BenefitsSection } from '../components/sections/BenefitsSection';
import { FaqSection } from '../components/sections/FaqSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { ScenariosSection } from '../components/sections/ScenariosSection';
import { SolutionsSection } from '../components/sections/SolutionsSection';
import type { ProjectItem } from '../data/voltgrid';

export function HomePage() {
  useEffect(() => {
    document.title =
      'VoltGrid — Швидкісні EV-зарядні станції для бізнесу та ЖК';
  }, []);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <SolutionsSection onSelectProject={setSelectedProject} />
      <BenefitsSection />

      <section
        id="areas"
        className="bg-white rounded-[32px] sm:rounded-[40px] border-y border-slate-200/80"
      >
        <div className="vg-container vg-section">
          <div className="max-w-2xl mb-10">
            <h2 className="m-0 font-display font-semibold text-3xl sm:text-4xl leading-tight tracking-tight text-ink">
              Попередній підбір конфігурації
            </h2>
            <p className="m-0 mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Оберіть параметри локації — система одразу підкаже базовий формат заряджання та
              додасть його до форми запиту.
            </p>
          </div>

          <ChargingConfigurator />
        </div>
      </section>

      <ProcessSection />
      <ScenariosSection />
      <FaqSection />

      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </Layout>
  );
}
