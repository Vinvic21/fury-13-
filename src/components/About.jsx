import { Phone } from 'lucide-react';
import { business, phoneHref } from '../data/businessInfo.js';
import Reveal from './Reveal.jsx';

export default function About() {
  const { address } = business;
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <Reveal className="clay about__card">
          <h2 id="about-title" className="h2">A tattoo shop in Alexandria, Virginia</h2>
          <p>
            {business.name} is at {address.street}, Suite 7, in {address.city}. The shop is open Tuesday through Saturday, 11 am to 7 pm, and closed on Sundays and Mondays.
          </p>
          <p>
            Look through the gallery to see the kinds of tattoos done at the shop, from fine linework to detailed realism and color.
          </p>
        </Reveal>

        <Reveal className="clay clay--night ask" delay={120}>
          <h3 className="h3">Have an idea?</h3>
          <p>Call the shop to ask about custom designs, flash tattoos and appointments.</p>
          <a className="btn btn--ember" href={phoneHref}>
            <Phone size={20} aria-hidden="true" />
            {business.phone.display}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
