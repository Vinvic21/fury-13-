import { Phone, Navigation } from 'lucide-react';
import { business, directionsUrl, phoneHref } from '../data/businessInfo.js';
import { gallery } from '../data/gallery.js';
import StatusChip from './StatusChip.jsx';

const pick = (id) => gallery.find((g) => g.id === id);
const a = pick('storm');
const b = pick('snake');
const c = pick('dragon');

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <StatusChip className="pop" />
          <h1 id="hero-title" className="hero__title">
            <span className="pop" style={{ '--i': 1 }}>Fury 13</span>{' '}
            <span className="pop" style={{ '--i': 2 }}>Tattoo</span>
          </h1>
          <p className="hero__lead pop" style={{ '--i': 3 }}>
            A tattoo shop in {business.address.city}, {business.address.regionName}. Browse recent work, then call the shop to talk about your idea.
          </p>
          <div className="hero__actions pop" style={{ '--i': 4 }}>
            <a className="btn btn--ember" href={phoneHref}>
              <Phone size={20} aria-hidden="true" />
              Call the shop
            </a>
            <a className="btn btn--clay" href={directionsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation size={20} aria-hidden="true" />
              Get directions
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="hero__art">
          <span className="blob blob--ember" aria-hidden="true" />
          <span className="blob blob--bone" aria-hidden="true" />

          <figure className="art art--a pop" style={{ '--i': 2 }}>
            <div className="clay-frame float" style={{ '--f': '0s' }}>
              <img src={a.src} width={a.w} height={a.h} alt={a.alt} fetchpriority="high" />
            </div>
          </figure>

          <figure className="art art--b pop" style={{ '--i': 3 }}>
            <div className="clay-frame float" style={{ '--f': '-2.4s' }}>
              <img src={b.src} width={b.w} height={b.h} alt={b.alt} />
            </div>
          </figure>

          <figure className="art art--c pop" style={{ '--i': 4 }}>
            <div className="clay-frame float" style={{ '--f': '-4.1s' }}>
              <img src={c.src} width={c.w} height={c.h} alt={c.alt} />
            </div>
          </figure>

          <div className="art art--badge pop" style={{ '--i': 5 }} aria-hidden="true">
            <div className="num-disc float" style={{ '--f': '-1.2s' }}>13</div>
          </div>
        </div>
      </div>
    </section>
  );
}
