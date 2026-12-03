import { PenTool, Zap, Layers } from 'lucide-react';
import Reveal from './Reveal.jsx';

const services = [
  {
    Icon: PenTool,
    title: 'Custom tattoos',
    text: 'Bring an idea and talk it through with the shop to turn it into a design made for you.',
  },
  {
    Icon: Zap,
    title: 'Flash tattoos',
    text: 'Ready-to-ink designs. Ask the shop what flash is available and how to book it.',
  },
  {
    Icon: Layers,
    title: 'Shading and color',
    text: 'Black and grey shading and full-color pieces both appear in the gallery below.',
  },
];

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <Reveal>
          <h2 id="services-title" className="h2">What we do</h2>
          <p className="lede">Call the shop to ask about any of these or to plan your piece.</p>
        </Reveal>
        <ul className="services__grid">
          {services.map(({ Icon, title, text }, i) => (
            <Reveal as="li" className="clay service" delay={i * 90} key={title}>
              <span className="icon-puff" aria-hidden="true"><Icon size={28} /></span>
              <h3 className="h3">{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
