import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from './ui/BrandMark';

type ObjectType = 'residential' | 'commercial' | 'private' | 'fleet';
type SpotsRange = '1-2' | '3-10' | '11-30' | '30+';
type PowerTier = 'lt22' | '22-60' | '60-150' | 'gt150';

const OBJECT_OPTIONS: { id: ObjectType; label: string; propertyValue: string }[] = [
  { id: 'residential', label: 'ЖК / ОСББ', propertyValue: 'Житловий комплекс / ОСББ' },
  { id: 'commercial', label: 'Бізнес-центр / ТРЦ', propertyValue: 'Бізнес-центр або ТРЦ' },
  { id: 'private', label: 'Приватний дім', propertyValue: 'Житловий комплекс / ОСББ' },
  { id: 'fleet', label: 'Автопарк / АЗК', propertyValue: 'АЗК, готель або автопарк' },
];

const SPOTS_OPTIONS: { id: SpotsRange; label: string }[] = [
  { id: '1-2', label: '1–2 місця' },
  { id: '3-10', label: '3–10 місць' },
  { id: '11-30', label: '11–30 місць' },
  { id: '30+', label: '30+ місць' },
];

const POWER_OPTIONS: { id: PowerTier; label: string }[] = [
  { id: 'lt22', label: 'до 22 кВт' },
  { id: '22-60', label: '22–60 кВт' },
  { id: '60-150', label: '60–150 кВт' },
  { id: 'gt150', label: '150+ кВт' },
];

export function ChargingConfigurator() {
  const [objectType, setObjectType] = useState<ObjectType>('residential');
  const [spots, setSpots] = useState<SpotsRange>('3-10');
  const [power, setPower] = useState<PowerTier>('22-60');

  const rec = useMemo(() => {
    const needsDlm =
      (spots !== '1-2' && power === 'lt22') ||
      ((spots === '11-30' || spots === '30+') && power !== 'gt150') ||
      objectType === 'residential';

    if (objectType === 'private') {
      return {
        format: power === 'lt22' ? 'AC 7–11 кВт' : 'AC 11–22 кВт',
        dlm: spots === '1-2' ? 'За потреби' : 'Рекомендовано DLM',
        access: 'Приватний доступ',
        points: spots === '1-2' ? '1–2 настінні станції' : '2–4 стійкові або настінні точки',
        summary: 'Компактна домашня зарядна система з урахуванням вільного ліміту вводу.',
      };
    }

    if (objectType === 'commercial' && (power === '60-150' || power === 'gt150')) {
      return {
        format: 'DC 60–160 кВт + AC 11–22 кВт',
        dlm: needsDlm ? 'Потрібне DLM-балансування' : 'Опціонально для пікових годин',
        access: 'RFID / App · OCPP білінг',
        points:
          spots === '1-2'
            ? '1 швидкісна DC-станція'
            : spots === '3-10'
              ? '1–2 DC + 2–6 AC точок'
              : 'Комбінований хаб (DC + AC)',
        summary:
          'Швидке підзаряджання відвідувачів з обліком сесій та керуванням навантаженням.',
      };
    }

    if (objectType === 'fleet') {
      return {
        format: power === '60-150' || power === 'gt150' ? 'DC 60–120 кВт + AC 22 кВт' : 'AC 11–22 кВт',
        dlm: 'Рекомендовано DLM за графіком',
        access: 'RFID водіїв · облік по авто',
        points:
          spots === '30+'
            ? 'Кластер із розподілом по зонах'
            : spots === '11-30'
              ? 'Серія AC 11–22 кВт + 1 DC'
              : '2–8 зарядних точок',
        summary:
          'Планове заряджання корпоративного транспорту без перевантаження вводу будівлі.',
      };
    }

    return {
      format: 'AC 7–22 кВт',
      dlm: needsDlm ? 'Рекомендовано DLM-балансування' : 'Опціонально DLM',
      access: 'RFID-картки · App / OCPP',
      points:
        spots === '1-2'
          ? '1–2 AC-станції'
          : spots === '3-10'
            ? '3–10 настінних/стійкових AC'
            : 'Поетапна лінія AC із запасом шин',
      summary:
        'Збалансоване рішення для регулярного заряджання на паркінгу з прозорим обліком.',
    };
  }, [objectType, spots, power]);

  const objectMeta = OBJECT_OPTIONS.find((o) => o.id === objectType)!;
  const spotsLabel = SPOTS_OPTIONS.find((s) => s.id === spots)!.label;
  const powerLabel = POWER_OPTIONS.find((p) => p.id === power)!.label;

  const contactHref = useMemo(() => {
    const configText = `Попередній підбір: ${objectMeta.label}, ${spotsLabel}, доступна потужність ${powerLabel}. Рекомендовано: ${rec.format} (${rec.dlm}).`;
    const params = new URLSearchParams({
      property: objectMeta.propertyValue,
      config: configText,
    });
    return `/contact?${params.toString()}`;
  }, [objectMeta, spotsLabel, powerLabel, rec.format, rec.dlm]);

  const optionClass = (active: boolean, mono = false) =>
    `min-h-11 px-3 py-2.5 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
      mono ? 'font-mono' : ''
    } ${
      active
        ? 'bg-ink border-ink text-white'
        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400 hover:text-ink'
    }`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 rounded-2xl overflow-hidden bg-white items-stretch">
      {/* Left: 3 evenly distributed steps */}
      <div className="lg:col-span-7 flex flex-col divide-y divide-slate-200">
        <div className="flex-1 flex flex-col justify-center p-6 sm:px-8 sm:py-7">
          <p className="m-0 mb-3 text-sm font-semibold text-ink">
            Тип об’єкта
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {OBJECT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={objectType === opt.id}
                onClick={() => setObjectType(opt.id)}
                className={optionClass(objectType === opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center p-6 sm:px-8 sm:py-7">
          <p className="m-0 mb-3 text-sm font-semibold text-ink">
            Кількість паркомісць
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {SPOTS_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={spots === opt.id}
                onClick={() => setSpots(opt.id)}
                className={optionClass(spots === opt.id, true)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center p-6 sm:px-8 sm:py-7">
          <p className="m-0 mb-3 text-sm font-semibold text-ink">
            Доступна потужність мережі
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {POWER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={power === opt.id}
                onClick={() => setPower(opt.id)}
                className={optionClass(power === opt.id, true)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right: calm light recommendation summary */}
      <div className="lg:col-span-5 bg-canvas p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-7 border-t lg:border-t-0 lg:border-l border-slate-200">
        <div>
          <p className="m-0 mb-2 text-sm text-slate-500">
            Рекомендований формат
          </p>
          <h3
            id="config-format"
            className="m-0 font-display font-semibold text-2xl sm:text-3xl leading-tight tracking-tight text-ink"
          >
            {rec.format}
          </h3>
          <p className="m-0 mt-3 text-sm leading-relaxed text-slate-600">
            {rec.summary}
          </p>

          <dl className="m-0 mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm">
            <div className="py-3.5 flex justify-between gap-4">
              <dt className="text-slate-500">Кількість точок</dt>
              <dd className="m-0 text-right font-medium text-ink">{rec.points}</dd>
            </div>
            <div className="py-3.5 flex justify-between gap-4">
              <dt className="text-slate-500">Балансування</dt>
              <dd className="m-0 text-right font-medium text-brand-deep">{rec.dlm}</dd>
            </div>
            <div className="py-3.5 flex justify-between gap-4">
              <dt className="text-slate-500">Керування</dt>
              <dd className="m-0 text-right font-medium text-ink">{rec.access}</dd>
            </div>
          </dl>
        </div>

        <Link
          to={contactHref}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand hover:bg-brand-hover px-5 text-sm font-semibold text-white no-underline transition-colors focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
        >
          Передати параметри в заявку
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </div>
  );
}
