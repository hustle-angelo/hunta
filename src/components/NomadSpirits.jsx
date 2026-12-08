import { NOMAD } from '../data'
import { ArrowUpRight, Beer, Instagram, Sparkle } from './Icons'
import './NomadSpirits.css'

export default function NomadSpirits() {
  return (
    <section
      id="nomad-spirits"
      className="nomad section banig banig--dark"
      aria-labelledby="nomad-title"
    >
      <div className="container">
        <div className="nomad__head reveal">
          <div className="nomad__intro">
            <p className="eyebrow eyebrow--light">Nomad Spirits · after dark</p>
            <h2 id="nomad-title" className="nomad__title">
              <span>Nomad</span>
              <em>Spirits</em>
            </h2>
            <p className="nomad__lede">
              Seven cocktails at ₱250 each. A little curious, a little familiar —
              made for the table after the plates are cleared.
            </p>
          </div>

          <div className="nomad__ig-card">
            <span className="nomad__ig-label">
              <Sparkle size={13} />
              Follow the pours
            </span>
            <a
              className="nomad__ig-link"
              href={NOMAD.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={18} />
              {NOMAD.handle}
              <ArrowUpRight size={16} />
            </a>
            <p>Small-batch cocktails, late-night specials, and whatever is on the turntable.</p>
          </div>
        </div>

        <div className="nomad__list-head">
          <span>The seven</span>
          <span>All ₱{NOMAD.cocktailPrice}</span>
        </div>

        <div className="nomad__list reveal">
          {NOMAD.cocktails.map((cocktail, index) => (
            <article className="nomad__row" key={cocktail.id}>
              <span className="nomad__num">0{index + 1}</span>
              <div className="nomad__row-main">
                <h3>{cocktail.name}</h3>
                <div className="nomad__tags" aria-label="Taste notes">
                  {cocktail.tags.map((tag) => (
                    <span className="nomad__tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <span className="nomad__price">₱{NOMAD.cocktailPrice}</span>
            </article>
          ))}
        </div>

        <div className="nomad__beer reveal">
          <span className="nomad__beer-icon" aria-hidden="true">
            <Beer size={34} />
          </span>
          <div className="nomad__beer-copy">
            <span className="nomad__beer-eyebrow">House promo</span>
            <h3>{NOMAD.beerPromo.title}</h3>
            <p>{NOMAD.beerPromo.desc}</p>
          </div>
          <span className="pill pill--outline-cream nomad__beer-pill">
            Buy 6 · free crackers
          </span>
        </div>
      </div>
    </section>
  )
}
