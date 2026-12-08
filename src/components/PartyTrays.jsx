import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CONTACT, PARTY_TRAYS, formatPrice } from '../data'
import { placeholderDataUri } from '../placeholders'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Close,
  Minus,
  Plus,
} from './Icons'
import './PartyTrays.css'

function trayPrice(basePrice, sizeKey) {
  const multiplier = PARTY_TRAYS.sizes[sizeKey].multiplier
  return Math.round((basePrice * multiplier) / 10) * 10
}

export default function PartyTrays() {
  const [sizeKey, setSizeKey] = useState('small')
  const [selectedTray, setSelectedTray] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const closeRef = useRef(null)
  const panelRef = useRef(null)
  const triggerRef = useRef(null)

  const size = PARTY_TRAYS.sizes[sizeKey]
  const unitPrice = selectedTray ? trayPrice(selectedTray.basePrice, sizeKey) : 0
  const subtotal = unitPrice * quantity
  const downpayment = Math.round(subtotal * 0.5)

  const openTray = (tray, trigger) => {
    triggerRef.current = trigger
    setSelectedTray(tray)
    setQuantity(1)
  }

  const closeTray = () => setSelectedTray(null)

  useEffect(() => {
    if (!selectedTray) return undefined

    document.body.classList.add('is-locked')
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeTray()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('is-locked')
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      triggerRef.current?.focus()
    }
  }, [selectedTray])

  const mailtoHref = selectedTray
    ? `mailto:${CONTACT.email}?subject=${encodeURIComponent(
        `Party tray order — ${selectedTray.name} (${size.label})`,
      )}&body=${encodeURIComponent(
        [
          'Hello Hunta, I would like to reserve a party tray.',
          '',
          `Tray: ${selectedTray.name}`,
          `Size: ${size.label} (serves ${size.serves})`,
          `Quantity: ${quantity}`,
          `Subtotal: ₱${formatPrice(subtotal)}`,
          `50% downpayment: ₱${formatPrice(downpayment)}`,
          '',
          'Preferred date:',
          'Name:',
          'Contact number:',
          'Delivery address / pickup:',
          'Notes:',
        ].join('\n'),
      )}`
    : ''

  return (
    <section
      id="party-trays"
      className="party section banig banig--dark"
      aria-labelledby="party-title"
    >
      <div className="container">
        <div className="party__head reveal">
          <div className="section-head section-head--light party__head-copy">
            <p className="eyebrow eyebrow--light">Party trays</p>
            <h2 id="party-title">Feed the whole table.</h2>
            <p>
              {PARTY_TRAYS.lead} Choose a size, tell us the date, and we will cook
              it fresh for your handaan.
            </p>
          </div>

          <div className="party__toggle-wrap">
            <span className="party__toggle-label">Choose a tray size</span>
            <div
              className="party__toggle"
              role="group"
              aria-label="Select party tray size"
            >
              {Object.entries(PARTY_TRAYS.sizes).map(([key, option]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={sizeKey === key}
                  className={`party__toggle-btn${
                    sizeKey === key ? ' is-active' : ''
                  }`}
                  onClick={() => setSizeKey(key)}
                >
                  <strong>{option.label}</strong>
                  <span>Serves {option.serves}</span>
                </button>
              ))}
            </div>
            <span className="party__toggle-note">
              Prices below update with your selected size.
            </span>
          </div>
        </div>

        <div className="party__grid reveal">
          {PARTY_TRAYS.trays.map((tray) => (
            <article className="tray-card" key={tray.id}>
              <div className="tray-card__media">
                <img
                  src={placeholderDataUri({
                    category: 'party-tray',
                    itemId: tray.id,
                    width: 440,
                    height: 330,
                  })}
                  alt={`Illustrated ${tray.name} party tray`}
                  loading="lazy"
                />
                <span className="pill pill--outline-cream tray-card__serves">
                  {size.label} · serves {size.serves}
                </span>
              </div>

              <div className="tray-card__body">
                <h3>{tray.name}</h3>
                <p>{tray.desc}</p>

                <div className="tray-card__foot">
                  <span className="tray-card__price">
                    <strong>₱{formatPrice(trayPrice(tray.basePrice, sizeKey))}</strong>
                    <small>per {size.label.toLowerCase()} tray</small>
                  </span>
                  <button
                    type="button"
                    className="tray-card__reserve"
                    onClick={(event) => openTray(tray, event.currentTarget)}
                  >
                    Reserve
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="party__policy reveal">
          <div className="party__policy-copy">
            <p className="eyebrow eyebrow--light">How it works</p>
            <h3>Give the kitchen a day. We will handle the rest.</h3>
            <p>
              Party trays are cooked to order in small batches. Reserve early so
              we can plan the market run and keep everything tasting like home.
            </p>
          </div>

          <ul className="party__policy-list">
            {PARTY_TRAYS.policy.map((item) => (
              <li key={item}>
                <CheckCircle size={18} />
                {item}
              </li>
            ))}
          </ul>

          <a
            className="btn btn--cream party__policy-cta"
            href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
              'Party tray inquiry',
            )}`}
          >
            Talk to us about your handaan
            <ArrowRight size={16} />
          </a>
        </div>
      </div>

      {selectedTray &&
        createPortal(
          <div
            className="tray-modal"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeTray()
            }}
          >
            <div
              className="tray-modal__panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="tray-order-title"
              ref={panelRef}
            >
              <button
                ref={closeRef}
                type="button"
                className="tray-modal__close"
                aria-label="Close order panel"
                onClick={closeTray}
              >
                <Close size={20} />
              </button>

              <p className="eyebrow">Party tray order</p>
              <h2 id="tray-order-title">Reserve {selectedTray.name}</h2>

              <div className="tray-modal__summary">
                <img
                  src={placeholderDataUri({
                    category: 'party-tray',
                    itemId: selectedTray.id,
                    width: 180,
                    height: 180,
                  })}
                  alt=""
                />
                <div>
                  <strong>{selectedTray.name}</strong>
                  <span>
                    {size.label} tray · serves {size.serves}
                  </span>
                  <span>₱{formatPrice(unitPrice)} each</span>
                </div>
              </div>

              <div className="tray-modal__row">
                <span className="tray-modal__row-label">Size</span>
                <div className="tray-modal__sizes" role="group" aria-label="Tray size">
                  {Object.entries(PARTY_TRAYS.sizes).map(([key, option]) => (
                    <button
                      key={key}
                      type="button"
                      className={sizeKey === key ? 'is-active' : undefined}
                      aria-pressed={sizeKey === key}
                      onClick={() => setSizeKey(key)}
                    >
                      {option.label}
                      <small>{option.serves}</small>
                    </button>
                  ))}
                </div>
              </div>

              <div className="tray-modal__row">
                <span className="tray-modal__row-label">Quantity</span>
                <div className="tray-modal__qty">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  >
                    <Minus size={16} />
                  </button>
                  <span aria-live="polite">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((value) => Math.min(20, value + 1))}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <div className="tray-modal__totals">
                <div>
                  <span>Subtotal</span>
                  <strong>₱{formatPrice(subtotal)}</strong>
                </div>
                <div>
                  <span>50% downpayment</span>
                  <strong>₱{formatPrice(downpayment)}</strong>
                </div>
                <p>
                  Order 1–2 days ahead. Delivery fees apply based on location. We
                  will confirm availability and payment details by email.
                </p>
              </div>

              <div className="tray-modal__actions">
                <button type="button" className="btn btn--outline" onClick={closeTray}>
                  Keep browsing
                </button>
                <a className="btn btn--primary" href={mailtoHref}>
                  Send order
                  <ArrowRight size={16} />
                </a>
              </div>

              <p className="tray-modal__fine">
                “Send order” opens your email app with these details filled in.
              </p>
            </div>
          </div>,
          document.body,
        )}
    </section>
  )
}
