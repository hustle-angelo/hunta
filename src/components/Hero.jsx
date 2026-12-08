import { ArrowRight, CheckCircle, Sparkle, Star } from './Icons'
import { heroPlaceholder } from '../placeholders'
import './Hero.css'

const heroSrc = `data:image/svg+xml;utf8,${encodeURIComponent(heroPlaceholder())}`

export default function Hero() {
  return (
    <section id="top" className="hero banig" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">Sample Website Only · By: Rollie Garcia</p>

          <h1 id="hero-title" className="hero__title">
            <span>Lutong Pamana,</span>
            <span>shared at</span>
            <em>your table.</em>
          </h1>

          <p className="hero__lede">
            Heritage home cooking, specialty coffee, party trays, and Nomad
            Spirits cocktails — cooked from memory and served fresh after you
            order.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary btn--lg" href="#menu">
              View Menu
              <ArrowRight size={17} />
            </a>
            <a className="btn btn--outline btn--lg" href="#party-trays">
              Order Party Tray
            </a>
          </div>

          <ul className="hero__trust" aria-label="A few things to know">
            <li>
              <Sparkle size={16} />
              Award-winning Minukmok
            </li>
            <li>
              <CheckCircle size={16} />
              Cooked after ordering
            </li>
            <li>
              <Star size={15} />
              Party trays 1–2 days ahead
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <img
              src={heroSrc}
              alt="Illustration of DIY Minukmok in a wooden lusong with banana leaves"
              width="760"
              height="900"
              fetchPriority="high"
            />
            <span className="pill pill--award hero__award">
              <Star size={12} />
              Award-winning heritage merienda
            </span>
            <span className="hero__stamp" aria-hidden="true">
              <span>Est.</span>
              <strong>Hunta</strong>
              <span>Lutong Pamana</span>
            </span>
          </div>

          <div className="hero__price">
            <span className="hero__price-label">DIY Minukmok</span>
            <strong>₱488</strong>
            <span className="hero__price-serves">serves 2–3</span>
          </div>
        </div>
      </div>
    </section>
  )
}
