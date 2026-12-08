import { useMemo, useRef, useState } from 'react'
import { MENU_CATEGORIES, MENU_ITEMS, formatPrice } from '../data'
import { placeholderDataUri } from '../placeholders'
import { Check, House, Star } from './Icons'
import './Menu.css'

const BADGES = {
  heritage: { label: 'Lutong Pamana', Icon: House },
  bestseller: { label: 'Best seller', Icon: Star },
  musttry: { label: 'Must try', Icon: Check },
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0])
  const tabRefs = useRef([])

  const items = useMemo(
    () => MENU_ITEMS[activeCategory] ?? [],
    [activeCategory],
  )

  const handleTabKeyDown = (event) => {
    const currentIndex = MENU_CATEGORIES.indexOf(activeCategory)
    let nextIndex = currentIndex

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % MENU_CATEGORIES.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex =
        (currentIndex - 1 + MENU_CATEGORIES.length) % MENU_CATEGORIES.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = MENU_CATEGORIES.length - 1
    } else {
      return
    }

    event.preventDefault()
    const nextCategory = MENU_CATEGORIES[nextIndex]
    setActiveCategory(nextCategory)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section id="menu" className="menu section banig" aria-labelledby="menu-title">
      <div className="container">
        <div className="menu__head reveal">
          <div className="section-head menu__head-copy">
            <p className="eyebrow">The menu</p>
            <h2 id="menu-title">Cooked from memory, made for sharing.</h2>
            <p>
              Heritage plates, comfort favorites, and coffee — all cooked after
              you order. Ask us what is best today.
            </p>
          </div>

          <div className="menu__head-note">
            <span className="menu__head-dot" aria-hidden="true" />
            <p>
              <strong>All dishes are cooked after ordering.</strong>
              <br />
              Please allow a little time for the kitchen to do it right.
            </p>
          </div>
        </div>

        <div className="menu__tabs-wrap">
          <div
            className="menu__tabs"
            role="tablist"
            aria-label="Menu categories"
          >
            {MENU_CATEGORIES.map((category, index) => (
              <button
                key={category}
                ref={(node) => {
                  tabRefs.current[index] = node
                }}
                type="button"
                role="tab"
                id={`tab-${category.toLowerCase()}`}
                aria-selected={activeCategory === category}
                aria-controls={`panel-${category.toLowerCase()}`}
                tabIndex={activeCategory === category ? 0 : -1}
                className={`menu__tab${
                  activeCategory === category ? ' is-active' : ''
                }`}
                onClick={() => setActiveCategory(category)}
                onKeyDown={handleTabKeyDown}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div
          key={activeCategory}
          className="menu__panel"
          role="tabpanel"
          id={`panel-${activeCategory.toLowerCase()}`}
          aria-labelledby={`tab-${activeCategory.toLowerCase()}`}
          tabIndex={0}
        >
          <div className="menu__panel-head">
            <span>
              {items.length} {items.length === 1 ? 'dish' : 'dishes'}
            </span>
            <span>Prices in Philippine pesos</span>
          </div>

          <div className="menu__grid">
            {items.map((item) => (
              <article className="menu-card" key={item.id}>
                <div className="menu-card__media">
                  <img
                    src={placeholderDataUri({
                      category: activeCategory,
                      itemId: item.id,
                      width: 460,
                      height: 345,
                    })}
                    alt=""
                    loading="lazy"
                  />
                  {item.badges.length > 0 && (
                    <div className="menu-card__badges">
                      {item.badges.map((badgeKey) => {
                        const badge = BADGES[badgeKey]
                        if (!badge) return null
                        return (
                          <span
                            className={`pill pill--${badgeKey}`}
                            key={badgeKey}
                          >
                            <badge.Icon size={11} />
                            {badge.label}
                          </span>
                        )
                      })}
                    </div>
                  )}
                </div>

                <div className="menu-card__body">
                  <div className="menu-card__title-row">
                    <h3>{item.name}</h3>
                    <span className="menu-card__price">
                      ₱{formatPrice(item.price)}
                    </span>
                  </div>
                  <p className="menu-card__desc">{item.desc}</p>
                  <div className="menu-card__foot">
                    <span className="menu-card__fresh">
                      <span aria-hidden="true" />
                      Cooked to order
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="menu__legend" aria-label="Menu badge legend">
          <span className="menu__legend-label">Legend</span>
          {Object.entries(BADGES).map(([key, badge]) => (
            <span className={`pill pill--${key}`} key={key}>
              <badge.Icon size={11} />
              {badge.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
