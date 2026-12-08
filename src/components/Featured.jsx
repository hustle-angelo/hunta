import { FEATURED, formatPrice } from '../data'
import { placeholderDataUri } from '../placeholders'
import { ArrowRight, Star } from './Icons'
import './Featured.css'

export default function Featured() {
  const { minukmok, setMeals } = FEATURED

  return (
    <section id="featured" className="featured section banig" aria-labelledby="featured-title">
      <div className="container">
        <div className="section-head featured__head reveal">
          <p className="eyebrow">House favorites</p>
          <h2 id="featured-title">Made for the middle of the table.</h2>
          <p>
            The dishes people come back for, plus celebration sets built for
            sharing. Every plate is cooked after you order.
          </p>
        </div>

        <div className="featured__grid">
          <article className="minukmok reveal">
            <div className="minukmok__media">
              <img
                src={placeholderDataUri({
                  category: 'featured',
                  itemId: 'minukmok',
                  width: 720,
                  height: 540,
                })}
                alt="Illustrated DIY Minukmok with a wooden lusong and saba bananas"
                loading="lazy"
              />
              <span className="pill pill--award minukmok__badge">
                <Star size={12} />
                {minukmok.award}
              </span>
            </div>

            <div className="minukmok__body">
              <div className="minukmok__meta">
                <span>DIY · serves 2–3</span>
                <strong>₱{formatPrice(minukmok.price)}</strong>
              </div>

              <h3>{minukmok.name}</h3>
              <p>{minukmok.desc}</p>

              <div className="minukmok__foot">
                <span className="minukmok__note">{minukmok.note}</span>
                <a className="btn btn--cream btn--sm" href="#menu">
                  Find it on the menu
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </article>

          <div className="sets reveal">
            <div className="sets__head">
              <h3>Celebration sets</h3>
              <span>Good for 5 to 8+</span>
            </div>

            <div className="sets__list">
              {setMeals.map((set, index) => (
                <article className="set-card" key={set.id}>
                  <div className="set-card__media">
                    <img
                      src={placeholderDataUri({
                        category: 'featured',
                        itemId: set.id,
                        width: 220,
                        height: 220,
                      })}
                      alt={`Illustrated ${set.name} set meal`}
                      loading="lazy"
                    />
                    <span className="set-card__num">0{index + 1}</span>
                  </div>

                  <div className="set-card__body">
                    <div className="set-card__top">
                      <h4>{set.name}</h4>
                      <span className="pill pill--heritage">Serves {set.serves}</span>
                    </div>
                    <p className="set-card__blurb">{set.blurb}</p>
                    <p className="set-card__includes">
                      {set.includes.slice(0, 3).join(' · ')}
                      {set.includes.length > 3
                        ? ` · +${set.includes.length - 3} more`
                        : ''}
                    </p>
                  </div>

                  <div className="set-card__price">
                    <strong>₱{formatPrice(set.price)}</strong>
                    <span>per set</span>
                  </div>
                </article>
              ))}
            </div>

            <p className="sets__note">
              Add dishes or swap favorites — tell us what the table needs and we
              will build the set around it.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
