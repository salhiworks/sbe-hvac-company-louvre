import { Fragment } from 'react';
import { useHref, useSite } from '../site/context';
import { image, text } from '../site/model';
import { BundledPicture, MediaPicture } from './Picture';

/** "Plain *warm* words" → plain words with <em> around the starred part (the ember words). */
export function Emphasis({ value }: { value: string }) {
  const parts = value.split(/\*([^*]+)\*/g);
  return (
    <>
      {parts.map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}

/** The blades of the louvre in front of the hero photograph: they open once, as the page arrives. */
const BLADES = 9;

/**
 * The top of the home page: a night-indigo band with the headline, and the
 * photograph seen through a supply grille whose blades tilt open. The ember
 * button is the one warm thing on the band.
 */
export function Hero() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'home.heroImage');
  const secondary = text(v, 'home.secondaryLabel');
  const secondaryLink = text(v, 'home.secondaryLink');
  const sizes = '(min-width: 64em) 38vw, (min-width: 40em) 60vw, 92vw';
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-text">
          {text(v, 'home.eyebrow') ? <p className="hero-eyebrow">{text(v, 'home.eyebrow')}</p> : null}
          <h1 id="hero-title" className="display hero-title">
            <Emphasis value={text(v, 'home.headline') || 'The right air, every season.'} />
          </h1>
          {text(v, 'home.intro') ? <p className="hero-intro">{text(v, 'home.intro')}</p> : null}
          <div className="hero-actions">
            <a className="button button--ember button--large" href={href('/quote/')}>
              {text(v, 'home.primaryCta') || 'Request a quote'}
            </a>
            {secondary && secondaryLink ? (
              <a className="link-arrow link-arrow--night" href={secondaryLink.startsWith('#') ? secondaryLink : href(secondaryLink)}>
                {secondary}
              </a>
            ) : null}
          </div>
          <p className="hero-safety">
            <span className="hero-safety-dot" aria-hidden="true" />
            <span>
              Smell gas or hear a carbon monoxide alarm? Don’t wait for a form. <a href={href('/contact/#safety')}>What to do now</a>
            </span>
          </p>
        </div>
        <figure className="register">
          <div className="register-frame">
            {own ? <MediaPicture image={own} sizes={sizes} priority className="register-photo" /> : <BundledPicture id="hero-heat-pump" sizes={sizes} priority className="register-photo" />}
            <span className="register-blades" aria-hidden="true">
              {Array.from({ length: BLADES }, (_, i) => (
                <span key={i} className="blade" style={{ ['--i' as string]: i }} />
              ))}
            </span>
          </div>
          <figcaption className="register-caption" aria-hidden="true">
            <span>Cool</span>
            <span className="register-scale">
              <span />
            </span>
            <span>Warm</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
