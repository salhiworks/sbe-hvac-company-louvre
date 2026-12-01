import { useState } from 'react';
import type { ProjectSummary } from '@profitstudio/service-business-engine';
import { useHref, useMounted, useSite } from '../site/context';
import { image, imagePairs, inSentence, list, monthLabel, paragraphs, slatNo, splitDescription, text } from '../site/model';
import { BundledPicture, MediaPicture } from '../components/Picture';
import { AirTag, BeforeAfter, ClosingBand, Faq, PageHead, Process, ProjectCard, SafetyNotice, ServiceBands, ServiceImage, priceOf } from '../components/Blocks';
import { Grille } from '../components/Grille';
import { Hero } from '../components/Hero';
import { LouvreRule, telHref } from '../components/Layout';

const CARD_SIZES = '(min-width: 64em) 30vw, (min-width: 40em) 45vw, 92vw';

// ---- Home -------------------------------------------------------------------

/** What a heating and air contractor asks before quoting, and why, as a survey sheet. */
function SurveySheet() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const rows = list<{ label?: string; body?: string }>(v, 'survey.items').filter((r) => (r.label ?? '').trim());
  if (!rows.length) return null;
  return (
    <section className="section survey" aria-labelledby="survey-title">
      <div className="survey-text">
        <p className="label">Before we quote</p>
        <h2 id="survey-title" className="display section-title">
          {text(v, 'survey.title') || 'What we ask before we quote — and why.'}
        </h2>
        {text(v, 'survey.intro') ? <p className="section-intro">{text(v, 'survey.intro')}</p> : null}
        <a className="button button--accent" href={href('/quote/')}>
          {text(v, 'home.primaryCta') || 'Request a quote'}
        </a>
      </div>
      <dl className="sheet">
        {rows.map((r, i) => (
          <div key={i} className="sheet-row">
            <dt>
              <span className="sheet-no" aria-hidden="true">
                {String.fromCharCode(65 + i)}
              </span>
              {r.label}
            </dt>
            {r.body ? <dd>{r.body}</dd> : null}
          </div>
        ))}
      </dl>
    </section>
  );
}

function Regulated() {
  const { data } = useSite();
  const body = paragraphs(text(data.values, 'regulated.body'));
  if (!body.length) return null;
  return (
    <section className="section regulated" aria-labelledby="regulated-title">
      <div className="regulated-head">
        <p className="label">Registrations and paperwork</p>
        <h2 id="regulated-title" className="display section-title">
          {text(data.values, 'regulated.title') || 'Gas and refrigerant: regulated work.'}
        </h2>
      </div>
      <div className="regulated-body">
        {body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </section>
  );
}

function WorkGrid({ projects, headingLevel = 3 }: { projects: ProjectSummary[]; headingLevel?: 2 | 3 }) {
  return (
    <div className={`works works--n${projects.length === 1 ? 1 : projects.length % 3 === 1 ? 'r1' : projects.length % 3 === 2 ? 'r2' : 'r0'}${projects.length % 2 ? ' works--odd' : ''}`}>
      {projects.map((p) => (
        <ProjectCard key={p.slug} project={p} sizes={CARD_SIZES} headingLevel={headingLevel} />
      ))}
    </div>
  );
}

export function HomePage() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const featured = data.projects.filter((p) => p.featured);
  const work = (featured.length ? featured : data.projects).slice(0, 3);
  return (
    <>
      <Hero />
      <Grille />
      <SurveySheet />
      <div className="section">
        <SafetyNotice id="home-safety" />
      </div>
      {work.length ? (
        <section className="section" aria-labelledby="work-title">
          <div className="section-head section-head--split">
            <div>
              <p className="label">Projects</p>
              <h2 id="work-title" className="display section-title">
                {text(v, 'home.workTitle') || 'Recent work'}
              </h2>
            </div>
            {text(v, 'home.workIntro') ? <p className="section-intro">{text(v, 'home.workIntro')}</p> : null}
          </div>
          <WorkGrid projects={work} />
          {data.projects.length > work.length ? (
            <p className="section-more">
              <a className="link-arrow" href={href('/projects/')}>
                All projects
              </a>
            </p>
          ) : null}
        </section>
      ) : null}
      <Regulated />
      <Process />
      {data.areas.length ? (
        <section className="section areas-strip" aria-labelledby="areas-strip-title">
          <h2 id="areas-strip-title" className="label">
            {text(v, 'areas.title') || 'Where we work'}
          </h2>
          <p className="areas-strip-list">{data.areas.map((a) => a.name).join(' · ')}</p>
          <a className="link-arrow" href={href('/areas/')}>
            Service areas
          </a>
        </section>
      ) : null}
      <ClosingBand />
    </>
  );
}

// ---- Services ---------------------------------------------------------------

export function ServicesPage() {
  const { data } = useSite();
  return (
    <>
      <PageHead eyebrow={text(data.values, 'brand.descriptor')} title="Services" intro={`${data.services.length === 1 ? 'One kind' : `${data.services.length} kinds`} of heating, cooling and ventilation work, each surveyed before it is quoted.`} />
      <section className="section section--tight" aria-label="All services">
        <ServiceBands services={data.services} headingLevel={2} />
      </section>
      <Process />
      <ClosingBand />
    </>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const { data } = useSite();
  const href = useHref();
  const index = data.services.findIndex((s) => s.slug === slug);
  const service = data.services[index];
  if (!service) return <NotFoundPage />;
  const price = priceOf(service, data.business);
  const { prose, included } = splitDescription(service.description);
  const related = data.projects.filter((p) => p.services.some((s) => s.slug === slug)).slice(0, 3);
  const others = data.services.filter((s) => s.slug !== slug);
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href={href('/services/')}>Services</a>
          </li>
          <li aria-current="page">{service.name}</li>
        </ol>
      </nav>
      <section className="service-hero" aria-labelledby="service-title">
        <div className="service-hero-text">
          <p className="label service-hero-label">
            <span>
              Slat {slatNo(index)} of {data.services.length}
            </span>
            <AirTag slug={service.slug} />
          </p>
          <h1 id="service-title" className="display page-title">
            {service.name}
          </h1>
          {service.summary ? <p className="page-intro">{service.summary}</p> : null}
          <dl className="spec">
            {price ? (
              <div>
                <dt>Price</dt>
                <dd>{price}</dd>
              </div>
            ) : null}
            {service.priceNote ? (
              <div>
                <dt>Quotation</dt>
                <dd>{service.priceNote}</dd>
              </div>
            ) : null}
          </dl>
          <a className="button button--accent button--large" href={href(`/quote/?service=${encodeURIComponent(service.slug)}`)}>
            Ask about {inSentence(service.name)}
          </a>
        </div>
        <div className="register register--light">
          <div className="register-frame">
            <ServiceImage service={service} sizes="(min-width: 64em) 40vw, 92vw" priority className="register-photo" />
          </div>
        </div>
      </section>
      {prose.length || included.length ? (
        <section className="section service-body" aria-label={`About ${inSentence(service.name)}`}>
          <div className="prose">
            {prose.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {included.length ? (
            <div className="included">
              <h2 className="label">Included</h2>
              <ul>
                {included.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}
      {slug === 'repairs' || slug === 'heating-systems' ? (
        <div className="section section--tight">
          <SafetyNotice id="service-safety" />
        </div>
      ) : null}
      {related.length ? (
        <section className="section" aria-labelledby="related-title">
          <div className="section-head">
            <h2 id="related-title" className="display section-title">
              {service.name}: examples
            </h2>
          </div>
          <WorkGrid projects={related} />
        </section>
      ) : null}
      {others.length ? (
        <section className="section" aria-labelledby="others-title">
          <div className="section-head">
            <h2 id="others-title" className="display section-title">
              Other services
            </h2>
          </div>
          <ul className="slat-list" role="list">
            {others.map((s) => (
              <li key={s.slug}>
                <a href={href(`/services/${s.slug}/`)}>
                  <span className="slat-list-no" aria-hidden="true">
                    {slatNo(data.services.indexOf(s))}
                  </span>
                  <span className="slat-list-name">{s.name}</span>
                  {s.summary ? <span className="slat-list-summary">{s.summary}</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <ClosingBand service={service.slug} />
    </>
  );
}

// ---- Projects ---------------------------------------------------------------

export function ProjectsPage() {
  const { data } = useSite();
  const mounted = useMounted();
  const [filter, setFilter] = useState<string | null>(null);
  const used = data.services.filter((s) => data.projects.some((p) => p.services.some((ps) => ps.slug === s.slug)));
  const shown = filter ? data.projects.filter((p) => p.services.some((s) => s.slug === filter)) : data.projects;
  return (
    <>
      <PageHead eyebrow="Projects" title={text(data.values, 'home.workTitle') || 'Recent work'} intro={text(data.values, 'home.workIntro')} />
      {mounted && used.length > 1 ? (
        <div className="filters" role="group" aria-label="Show projects by service">
          <button type="button" className="chip" aria-pressed={filter === null} onClick={() => setFilter(null)}>
            All
          </button>
          {used.map((s) => (
            <button key={s.slug} type="button" className="chip" aria-pressed={filter === s.slug} onClick={() => setFilter(s.slug)}>
              {s.name}
            </button>
          ))}
        </div>
      ) : null}
      <p className="visually-hidden" role="status">
        {mounted ? `${shown.length} ${shown.length === 1 ? 'project' : 'projects'} shown` : ''}
      </p>
      {shown.length ? (
        <div className="section section--tight">
          <WorkGrid projects={shown} headingLevel={2} />
        </div>
      ) : (
        <p className="empty">Projects will appear here once they are published.</p>
      )}
      <ClosingBand />
    </>
  );
}

export function ProjectPage({ slug }: { slug: string }) {
  const { data } = useSite();
  const href = useHref();
  const project = data.project && data.project.slug === slug ? data.project : null;
  const summary = data.projects.find((p) => p.slug === slug);
  if (!project) {
    return summary ? <LoadingPage /> : <NotFoundPage />;
  }
  const { pairs, others } = imagePairs(project.images);
  const cover = pairs[0]?.after ?? others[0] ?? null;
  const gallery = pairs.length ? others : others.slice(1);
  const month = monthLabel(project.completedMonth, data.business.locale);
  const more = data.projects.filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href={href('/projects/')}>Projects</a>
          </li>
          <li aria-current="page">{project.title}</li>
        </ol>
      </nav>
      <PageHead eyebrow={project.services.map((s) => s.name).join(' · ') || 'Project'} title={project.title} intro={project.summary ?? undefined}>
        {data.mode !== 'live' ? <p className="demo-note">Demonstration project — stock photographs, not this business's own work.</p> : null}
      </PageHead>
      {cover ? (
        <div className="section section--tight">
          <MediaPicture image={cover} sizes="(min-width: 80em) 1200px, 100vw" priority className="project-cover" />
        </div>
      ) : null}
      <section className="section project-body" aria-label="The project">
        <div className="prose">
          {paragraphs(project.story ?? '').map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <dl className="spec spec--column">
          {project.place ? (
            <div>
              <dt>Place</dt>
              <dd>{project.place}</dd>
            </div>
          ) : null}
          {month ? (
            <div>
              <dt>Completed</dt>
              <dd>{month}</dd>
            </div>
          ) : null}
          {project.services.length ? (
            <div>
              <dt>Services</dt>
              <dd>
                <ul className="plain-list">
                  {project.services.map((s) => (
                    <li key={s.slug}>
                      <a href={href(`/services/${s.slug}/`)}>{s.name}</a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
        </dl>
      </section>
      {pairs.length ? (
        <section className="section" aria-labelledby="before-after-title">
          <div className="section-head">
            <h2 id="before-after-title" className="display section-title">
              Before and after
            </h2>
          </div>
          {pairs.map((pair, i) => (
            <BeforeAfter key={i} before={pair.before} after={pair.after} sizes="(min-width: 80em) 1200px, 100vw" />
          ))}
        </section>
      ) : null}
      {gallery.length ? (
        <section className="section" aria-label="More photographs">
          <div className={`gallery gallery--${Math.min(gallery.length, 3)}`}>
            {gallery.map((img, i) => (
              <MediaPicture key={i} image={img} sizes={gallery.length === 1 ? '(min-width: 80em) 1200px, 100vw' : '(min-width: 64em) 44vw, 100vw'} className="gallery-image" />
            ))}
          </div>
        </section>
      ) : null}
      {more.length ? (
        <section className="section" aria-labelledby="more-title">
          <div className="section-head">
            <h2 id="more-title" className="display section-title">
              More projects
            </h2>
          </div>
          <WorkGrid projects={more} />
        </section>
      ) : null}
      <ClosingBand />
    </>
  );
}

// ---- About, areas, contact, privacy -----------------------------------------

export function AboutPage() {
  const { data } = useSite();
  const v = data.values;
  const own = image(v, 'about.image');
  const principles = list<{ title?: string; body?: string }>(v, 'about.principles').filter((p) => (p.title ?? '').trim());
  return (
    <>
      <PageHead eyebrow="About" title={text(v, 'about.title')} intro={text(v, 'about.intro')} />
      <section className="section about-body" aria-label="About the business">
        <div className="register register--light about-register">
          <div className="register-frame">
            {own ? <MediaPicture image={own} sizes="(min-width: 64em) 40vw, 92vw" className="register-photo" /> : <BundledPicture id="radiator-valve" sizes="(min-width: 64em) 40vw, 92vw" className="register-photo" />}
          </div>
        </div>
        <div className="prose">
          {paragraphs(text(v, 'about.body')).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>
      {principles.length ? (
        <section className="section" aria-labelledby="principles-title">
          <div className="section-head">
            <h2 id="principles-title" className="display section-title">
              How we work
            </h2>
          </div>
          <ul className={`principles principles--${principles.length}`} role="list">
            {principles.map((p, i) => (
              <li key={i}>
                <LouvreRule />
                <h3>{p.title}</h3>
                {p.body ? <p>{p.body}</p> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <Regulated />
      <ClosingBand />
    </>
  );
}

export function AreasPage() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'areas.image');
  return (
    <>
      <PageHead eyebrow="Service areas" title={text(v, 'areas.title') || 'Where we work'} intro={text(v, 'areas.intro')} />
      <div className="section section--tight">
        {own ? <MediaPicture image={own} sizes="(min-width: 80em) 1200px, 100vw" priority className="wide-image" /> : <BundledPicture id="terraced-street" sizes="(min-width: 80em) 1200px, 100vw" priority className="wide-image" />}
      </div>
      <section className="section" aria-labelledby="area-list-title">
        <div className="section-head">
          <h2 id="area-list-title" className="display section-title">
            Areas
          </h2>
        </div>
        {data.areas.length ? (
          <table className="area-table">
            <thead>
              <tr>
                <th scope="col">Area</th>
                <th scope="col">Postcodes</th>
              </tr>
            </thead>
            <tbody>
              {data.areas.map((a) => (
                <tr key={a.name}>
                  <th scope="row">{a.name}</th>
                  <td>{a.postcodePrefixes.length ? a.postcodePrefixes.join(', ') : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="empty">Ask us whether we work in your area.</p>
        )}
        <p className="section-more">
          <a className="link-arrow" href={href('/quote/')}>
            Not listed? Ask anyway
          </a>
        </p>
      </section>
      <ClosingBand />
    </>
  );
}

export function ContactPage() {
  const { data } = useSite();
  const href = useHref();
  const b = data.business;
  const hours = text(data.values, 'contact.hours');
  return (
    <>
      <PageHead eyebrow="Contact" title="Get in touch" intro={text(data.values, 'contact.intro')} />
      <section className="section contact-grid" aria-label="Ways to reach us">
        <div className="contact-card">
          <h2 className="display contact-card-title">Request a quote</h2>
          <p>A few questions about the work, your system and your home. It is not a booking — you decide once you have the quotation.</p>
          <a className="button button--accent button--large" href={href('/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Request a quote'}
          </a>
        </div>
        <dl className="spec spec--column contact-details">
          {b.phone ? (
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={telHref(b.phone)}>{b.phone}</a>
              </dd>
            </div>
          ) : null}
          {b.email ? (
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${b.email}`}>{b.email}</a>
              </dd>
            </div>
          ) : null}
          {b.messagingUrl ? (
            <div>
              <dt>Message</dt>
              <dd>
                <a href={b.messagingUrl} rel="noopener">
                  Send a message
                </a>
              </dd>
            </div>
          ) : null}
          {b.address ? (
            <div>
              <dt>Address</dt>
              <dd>{b.address}</dd>
            </div>
          ) : null}
          {hours ? (
            <div>
              <dt>Hours</dt>
              <dd>{hours}</dd>
            </div>
          ) : null}
        </dl>
      </section>
      <div className="section section--tight">
        <SafetyNotice id="safety" />
      </div>
      <Faq />
    </>
  );
}

export function PrivacyPage() {
  const { data } = useSite();
  return (
    <>
      <PageHead eyebrow="Privacy" title="Privacy and your request" />
      <section className="section narrow prose" aria-label="Privacy">
        {data.mode !== 'live' ? <p className="demo-note">This is a demonstration website: requests sent here are not sent to anyone, and nothing leaves your browser.</p> : null}
        {paragraphs(text(data.values, 'privacy.body')).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>
    </>
  );
}

export function NotFoundPage() {
  const { data } = useSite();
  const href = useHref();
  return (
    <>
      <PageHead eyebrow="404 · nothing on this vent" title="Page not found" intro="The page may have moved, or the address may have a typing mistake." />
      <section className="section narrow" aria-label="Where to go next">
        <LouvreRule />
        <ul className="plain-list link-list">
          <li>
            <a className="link-arrow" href={href('/')}>
              Home
            </a>
          </li>
          <li>
            <a className="link-arrow" href={href('/services/')}>
              Services
            </a>
          </li>
          {data.projects.length ? (
            <li>
              <a className="link-arrow" href={href('/projects/')}>
                Projects
              </a>
            </li>
          ) : null}
          <li>
            <a className="link-arrow" href={href('/contact/')}>
              Contact
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}

export function LoadingPage() {
  return (
    <section className="section narrow loading" aria-busy="true">
      <p role="status">Loading…</p>
    </section>
  );
}
