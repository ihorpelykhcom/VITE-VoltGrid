import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ArrowRightIcon } from '../components/ui/BrandMark';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { VoltIcon } from '../components/ui/VoltIcon';
import { SOLUTIONS } from '../data/voltgrid';

const PROPERTY_TYPES = [
  'Житловий комплекс / ОСББ',
  'Бізнес-центр або ТРЦ',
  'АЗК, готель або автопарк',
];

const CONTACT_CARDS = [
  {
    icon: '✉',
    title: 'Оцінка об’єкта',
    description: 'Оцінка електромережі та розміщення AC/DC зарядних точок.',
    linkText: 'Оцінка локації',
  },
  {
    icon: '◈',
    title: 'Комерційна локація',
    description:
      'Підбір зарядного обладнання, облік сесій та керування навантаженням.',
    linkText: 'Зарядна інфраструктура',
  },
  {
    icon: '☏',
    title: 'Підтримка',
    description: 'Для консультації з питань підтримки залиште запит через форму.',
    linkText: 'Зв’язатися з нами',
  },
];

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service');
  const initialConfig = searchParams.get('config');
  const initialProperty = searchParams.get('property');
  const matchedServiceTitle = initialService
    ? (SOLUTIONS.find((s) => s.serviceSlug === initialService)?.title ??
      initialService)
    : null;

  useEffect(() => {
    document.title = 'Контакти — VoltGrid';
  }, []);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [property, setProperty] = useState(() =>
    initialProperty && PROPERTY_TYPES.includes(initialProperty)
      ? initialProperty
      : PROPERTY_TYPES[0],
  );
  const [message, setMessage] = useState(() => {
    if (initialConfig) return initialConfig;
    if (matchedServiceTitle) return `Мене цікавить рішення: ${matchedServiceTitle}.`;
    return '';
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitted(false);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    }, 450);
  };

  return (
    <Layout>
      <section className="vg-container pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h1 className="m-0 font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight text-ink">
            Запит на консультацію
          </h1>
          <p className="m-0 mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Опишіть об’єкт і потреби — підготуємо інформацію щодо оптимальної конфігурації
            зарядної інфраструктури.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-2xl overflow-hidden bg-slate-200 border border-slate-200 h-72 sm:h-80 lg:h-[26rem]">
              <iframe
                loading="lazy"
                src="https://maps.google.com/maps?q=Kyiv%20Ukraine&z=12&output=embed"
                title="Карта Києва"
                className="border-0 w-full h-full grayscale-[0.4] contrast-[0.95] opacity-95"
              />
            </div>

            <div className="grid gap-3">
              {CONTACT_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-4"
                >
                  <span
                    aria-hidden="true"
                    className="grid place-items-center size-10 rounded-xl bg-brand-soft text-brand-deep shrink-0"
                  >
                    <VoltIcon icon={card.icon} className="size-5" />
                  </span>
                  <div>
                    <h2 className="m-0 font-display font-semibold text-base text-ink mb-1">
                      {card.title}
                    </h2>
                    <p className="m-0 text-slate-600 text-sm leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <form
            id="contact-form"
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-9 flex flex-col gap-5"
          >
            <div className="pb-4 border-b border-slate-100">
              <h2 className="m-0 font-display font-semibold text-2xl text-ink">
                Параметри локації
              </h2>
              <p className="m-0 mt-1 text-sm text-slate-500">
                Заповніть короткий опис об’єкта
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Ім’я
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Олександр Коваленко"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="h-12 w-full bg-canvas border-slate-200 rounded-xl px-4 text-sm text-ink placeholder:text-slate-400 focus-visible:bg-white focus-visible:border-brand"
                />
              </div>

              <div>
                <Label
                  htmlFor="phone"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Номер телефону
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+38 (044) 555-01-98"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  className="h-12 w-full bg-canvas border-slate-200 rounded-xl px-4 text-sm font-mono text-ink tabular-nums placeholder:text-slate-400 focus-visible:bg-white focus-visible:border-brand"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Електронна пошта
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="oleksandr@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-12 w-full bg-canvas border-slate-200 rounded-xl px-4 text-sm text-ink placeholder:text-slate-400 focus-visible:bg-white focus-visible:border-brand"
                />
              </div>

              <div>
                <Label
                  htmlFor="property"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Тип об’єкта
                </Label>
                <Select name="property" value={property} onValueChange={setProperty}>
                  <SelectTrigger
                    id="property"
                    className="h-12 w-full bg-canvas border-slate-200 rounded-xl px-4 text-sm text-ink focus-visible:bg-white focus-visible:border-brand"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-slate-200 rounded-xl">
                    {PROPERTY_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label
                htmlFor="message"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Повідомлення
              </Label>
              <Textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Вкажіть кількість паркомісць, доступну потужність або бажаний тип зарядних станцій..."
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="w-full min-h-32 bg-canvas border-slate-200 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-slate-400 resize-y focus-visible:bg-white focus-visible:border-brand"
              />
            </div>

            <Button
              type="submit"
              disabled={submitting}
              className="h-13 w-full rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-75 text-white font-semibold text-sm sm:text-base cursor-pointer gap-2"
            >
              {submitting ? 'Надсилання…' : 'Надіслати запит'}
              {!submitting && <ArrowRightIcon className="size-4" />}
            </Button>

            {submitted && (
              <div
                role="status"
                className="text-sm text-brand-deep bg-brand-soft border border-emerald-200 px-4 py-3.5 rounded-xl leading-relaxed"
              >
                <strong className="block font-semibold text-emerald-900 mb-0.5">
                  Заявку успішно надіслано!
                </strong>
                Дякуємо за звернення — наш інженер зв’яжеться з вами протягом робочого дня.
              </div>
            )}
          </form>
        </div>
      </section>
    </Layout>
  );
}
