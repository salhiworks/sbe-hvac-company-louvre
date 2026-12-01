import { useState, type ReactNode } from 'react';
import { currencyExponent, formatMoney, type Business, type ProjectImage, type ProjectSummary, type Service } from '@profitstudio/service-business-engine';
import { useHref, useMounted, useSite } from '../site/context';
import { airOf, coverImage, imagePairs, list, monthLabel, paragraphs, slatNo, text } from '../site/model';
import type { PhotoId } from '../site/photos.generated';
import { BundledPicture, MediaPicture } from './Picture';

/** The bundled photograph for each of the six default services (used until the owner uploads one). */
export const SERVICE_PHOTOS: Record<string, PhotoId> = {
  'heating-systems': 'radiator-column',
  'heat-pumps': 'heat-pump-garden',
  'air-conditioning': 'room-air-conditioner',
  ventilation: 'condensation-window',
  servicing: 'leak-check',
  repairs: 'boiler-controls',
};

export function ServiceImage({ service, sizes, priority, className }: { service: Service; sizes: string; priority?: boolean; className?: string }) {
  if (service.image) return <MediaPicture image={service.image} sizes={sizes} priority={priority} className={className} />;
  const bundled = SERVICE_PHOTOS[service.slug];
  return bundled ? <BundledPicture id={bundled} sizes={sizes} priority={priority} className={className} /> : <div className={`${className ?? ''} picture-blank`} aria-hidden="true" />;
}

/** "From £450", or null without a price or a currency. */
export function priceOf(service: Service, business: Business): string | null {
  if (service.startingPriceMinor === null || !business.currency) return null;
  const major = service.startingPriceMinor / 10 ** currencyExponent(business.currency);
  const label = Number.isInteger(major)
    ? new Intl.NumberFormat(business.locale || 'en-GB', { style: 'currency', currency: business.currency, maximumFractionDigits: 0 }).format(major)
    : formatMoney(service.startingPriceMinor, business.currency, business.locale);
  return `From ${label}`;
}

/** The air a service is mostly about, as a small tag (heat, cool, air, all year). */
export function AirTag({ slug }: { slug: string }) {
  const air = airOf(slug);
  if (!air) return null;
  return <span className={`air-tag air-tag--${air.toLowerCase().replace(/\s+/g, '-')}`}>{air}</span>;
}

/** The services as a stack of wide bands: number, name and tag, summary, price, and a photo strip. */
export function ServiceBands({ services, headingLevel = 3 }: { services: Service[]; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  if (!services.length) return <p className="empty">Services will appear here once they are published.</p>;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <ul className="bands" role="list">
      {services.map((s) => {
        const index = data.services.findIndex((x) => x.slug === s.slug);
        const price = priceOf(s, data.business);
        return (
          <li key={s.slug} className="band">
            <a className="band-link" href={href(`/services/${s.slug}/`)}>
              <span className="band-no" aria-hidden="true">
                {slatNo(index < 0 ? 0 : index)}
              </span>
              <span className="band-text">
                <Heading className="band-title">{s.name}</Heading>
                {s.summary ? <span className="band-summary">{s.summary}</span> : null}
                <span className="band-meta">
                  <AirTag slug={s.slug} />
                  <span className="band-price">{price ?? s.priceNote ?? ''}</span>
                </span>
              </span>
              <span className="band-photo">
                <ServiceImage service={s} sizes="(min-width: 64em) 26vw, (min-width: 40em) 34vw, 92vw" />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function ProjectMeta({ project }: { project: ProjectSummary }) {
  const { data } = useSite();
  const month = monthLabel(project.completedMonth, data.business.locale);
  const parts = [project.place, month].filter(Boolean);
  return parts.length ? <p className="meta">{parts.join(' · ')}</p> : null;
}

export function ProjectCard({ project, sizes, headingLevel = 3 }: { project: ProjectSummary; sizes: string; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  const cover = coverImage(project);
  const hasPair = imagePairs(project.images).pairs.length > 0;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className="work">
      <a href={href(`/projects/${project.slug}/`)} className="work-link">
        <span className="work-photo">
          {cover ? <MediaPicture image={cover} sizes={sizes} alt="" /> : <span className="picture-blank" aria-hidden="true" />}
          <span className="work-tags" aria-hidden="true">
            {hasPair ? <span className="tag">Before / after</span> : null}
            {data.mode !== 'live' ? <span className="tag tag--quiet">Demonstration</span> : null}
          </span>
        </span>
        <Heading className="work-title">{project.title}</Heading>
      </a>
      <ProjectMeta project={project} />
      {project.services.length ? <p className="work-services">{project.services.map((s) => s.name).join(' · ')}</p> : null}
    </article>
  );
}

/**
 * Before and after, side by side as built. Once the page is interactive it
 * becomes one frame with a slider (a native range input: keyboard and
 * screen reader friendly). Only for genuine pairs the owner uploads.
 */
export function BeforeAfter({ before, after, sizes }: { before: ProjectImage; after: ProjectImage; sizes: string }) {
  const mounted = useMounted();
  const [split, setSplit] = useState(50);
  if (!mounted) {
    return (
      <div className="before-after before-after--static">
        <figure>
          <MediaPicture image={before} sizes={sizes} />
          <figcaption>Before</figcaption>
        </figure>
        <figure>
          <MediaPicture image={after} sizes={sizes} />
          <figcaption>After</figcaption>
        </figure>
      </div>
    );
  }
  return (
    <figure className="before-after before-after--slider" style={{ ['--split' as string]: `${split}%` }}>
      <div className="before-after-frame">
        <MediaPicture image={after} sizes={sizes} className="before-after-after" />
        <MediaPicture image={before} sizes={sizes} className="before-after-before" />
        <span className="before-after-label before-after-label--before" aria-hidden="true">
          Before
        </span>
        <span className="before-after-label before-after-label--after" aria-hidden="true">
          After
        </span>
        <span className="before-after-handle" aria-hidden="true" />
      </div>
      <label className="before-after-control">
        <span className="visually-hidden">Compare before and after: percentage of the before photo shown</span>
        <input type="range" min={0} max={100} step={1} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-valuetext={`${split}% before, ${100 - split}% after`} />
      </label>
      <figcaption className="visually-hidden">
        Before: {before.alt}. After: {after.alt}.
      </figcaption>
    </figure>
  );
}

/** "How a quote works" along one airflow line, cool to warm. */
export function Process() {
  const { data } = useSite();
  const steps = list<{ title?: string; body?: string }>(data.values, 'process.steps').filter((s) => (s.title ?? '').trim());
  if (!steps.length) return null;
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="section-head">
        <p className="label">How a quote works</p>
        <h2 id="process-title" className="display section-title">
          {text(data.values, 'process.title') || 'From request to quotation'}
        </h2>
      </div>
      <ol className="flow" style={{ ['--steps' as string]: steps.length }}>
        {steps.map((s, i) => (
          <li key={i} className="flow-step">
            <span className="flow-no" aria-hidden="true">
              {i + 1}
            </span>
            <h3>{s.title}</h3>
            {s.body ? <p>{s.body}</p> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

/** The honest gas and carbon monoxide notice: what to do instead of filling in a form. */
export function SafetyNotice({ id, compact = false, headingLevel = 2 }: { id?: string; compact?: boolean; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const items = list<{ title?: string; body?: string }>(data.values, 'safety.items').filter((s) => (s.title ?? '').trim());
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const titleId = `${id ?? 'safety'}-title`;
  return (
    <section className={`safety${compact ? ' safety--compact' : ''}`} id={id} aria-labelledby={titleId}>
      <div className="safety-head">
        <p className="safety-label">Not an emergency line</p>
        <Heading id={titleId} className="safety-title">
          {text(data.values, 'safety.title') || 'Smell gas? Carbon monoxide alarm sounding?'}
        </Heading>
        {text(data.values, 'safety.intro') ? <p className="safety-intro">{text(data.values, 'safety.intro')}</p> : null}
      </div>
      {items.length ? (
        <ol className="safety-list">
          {items.map((s, i) => (
            <li key={i}>
              <strong>{s.title}</strong>
              {s.body ? <span>{s.body}</span> : null}
            </li>
          ))}
        </ol>
      ) : null}
    </section>
  );
}

export function Faq({ headingId = 'faq-title' }: { headingId?: string }) {
  const { data } = useSite();
  const items = list<{ question?: string; answer?: string }>(data.values, 'faq.items').filter((q) => (q.question ?? '').trim());
  if (!items.length) return null;
  return (
    <section className="section faq" aria-labelledby={headingId}>
      <div className="section-head">
        <h2 id={headingId} className="display section-title">
          {text(data.values, 'faq.title') || 'Questions'}
        </h2>
      </div>
      <div className="faq-list">
        {items.map((q, i) => (
          <details key={i} className="faq-item">
            <summary>{q.question}</summary>
            {paragraphs(q.answer ?? '').map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </details>
        ))}
      </div>
    </section>
  );
}

export function ClosingBand({ title, body, service }: { title?: string; body?: string; service?: string }) {
  const { data } = useSite();
  const href = useHref();
  const heading = title ?? text(data.values, 'home.closingTitle');
  const text_ = body ?? text(data.values, 'home.closingBody');
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-inner">
        <h2 id="closing-title" className="display closing-title">
          {heading || 'Tell us about your home.'}
        </h2>
        <div className="closing-side">
          {text_ ? <p>{text_}</p> : null}
          <a className="button button--ember button--large" href={href(service ? `/quote/?service=${encodeURIComponent(service)}` : '/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Request a quote'}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageHead({ eyebrow, title, intro, children }: { eyebrow?: ReactNode; title: ReactNode; intro?: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      {eyebrow ? <div className="label page-eyebrow">{eyebrow}</div> : null}
      <h1 className="display page-title">{title}</h1>
      {intro ? <p className="page-intro">{intro}</p> : null}
      {children}
    </header>
  );
}
