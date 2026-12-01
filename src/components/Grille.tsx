// The grille: Temperate's signature. The services as the blades of a large
// louvred supply grille in a perforated frame. Each blade is a native
// <details> in one exclusive group (name="grille"), so only one is open at a
// time — with a keyboard, a screen reader and without JavaScript alike. An
// open blade tilts and lets the air through: its photograph, what the work
// includes, the price or how it is quoted, and the way to ask about it.
import { useHref, useSite } from '../site/context';
import { inSentence, slatNo, splitDescription, text } from '../site/model';
import { AirTag, priceOf, ServiceImage } from './Blocks';

export function Grille() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const services = data.services;
  return (
    <section className="grille-section" id="the-grille" aria-labelledby="grille-title">
      <div className="section-head section-head--split">
        <div>
          <p className="label">Services</p>
          <h2 id="grille-title" className="display section-title">
            {text(v, 'grille.title') || 'Six ways we move heat and air.'}
          </h2>
        </div>
        {text(v, 'grille.intro') ? <p className="section-intro">{text(v, 'grille.intro')}</p> : null}
      </div>
      {services.length ? (
        <div className="grille">
          <span className="grille-flange" aria-hidden="true" />
          <div className="grille-blades">
            {services.map((s, i) => {
              const price = priceOf(s, data.business);
              const { included } = splitDescription(s.description);
              return (
                <details key={s.slug} className="slat" name="grille" open={i === 0}>
                  <summary className="slat-head">
                    <span className="slat-blade" aria-hidden="true" />
                    <span className="slat-no" aria-hidden="true">
                      {slatNo(i)}
                    </span>
                    <span className="slat-name">{s.name}</span>
                    <AirTag slug={s.slug} />
                    <span className="slat-air" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </span>
                  </summary>
                  <div className="slat-panel">
                    <ServiceImage service={s} sizes="(min-width: 64em) 30vw, 92vw" className="slat-photo" />
                    <div className="slat-body">
                      <h3 className="slat-title">{s.name}</h3>
                      {s.summary ? <p className="slat-summary">{s.summary}</p> : null}
                      {included.length ? (
                        <ul className="slat-included">
                          {included.slice(0, 4).map((item, j) => (
                            <li key={j}>{item}</li>
                          ))}
                        </ul>
                      ) : null}
                      <p className="slat-price">
                        {price ? <strong>{price}</strong> : null}
                        {price && s.priceNote ? ' · ' : null}
                        {s.priceNote ?? null}
                      </p>
                      <p className="slat-actions">
                        <a className="button button--accent" href={href(`/quote/?service=${encodeURIComponent(s.slug)}`)}>
                          Ask about {inSentence(s.name)}
                        </a>
                        <a className="link-arrow" href={href(`/services/${s.slug}/`)}>
                          More about {inSentence(s.name)}
                        </a>
                      </p>
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      ) : (
        <p className="empty">Services will appear here once they are published.</p>
      )}
    </section>
  );
}
