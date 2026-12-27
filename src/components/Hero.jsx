import { useState } from 'react'
import confetti from 'canvas-confetti'
import StickerSlot from './StickerSlot.jsx'

export default function Hero() {
  const [isNoteOpen, setIsNoteOpen] = useState(false)

  function openSurprise() {
    setIsNoteOpen(true)
    confetti({
      particleCount: 110,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#2563eb', '#0ea5e9', '#06b6d4', '#facc15', '#fb7185', '#818cf8', '#34d399'],
    })
  }

  return (
    <section className="hero" id="home">
      <div className="hero__sparkle hero__sparkle--one" aria-hidden="true">✦</div>
      <div className="hero__sparkle hero__sparkle--two" aria-hidden="true">✧</div>
      <div className="hero__content">
        <p className="eyebrow hero__eyebrow">A little birthday love from your ohana</p>
        <h1>
          Happy birthday,
          <br />
          <span>Queen!</span>
        </h1>
        <p className="hero__intro">
          Hari ini adalah hari spesial kamyuuh dimana kamu bertambah usia, aseek my kembang desa punggelan
        </p>
        <button className="button" type="button" onClick={openSurprise}>
          {isNoteOpen ? 'Tebar confetti lagi' : 'Klik dulu seng'}
          <span aria-hidden="true"> ↗</span>
        </button>
        {isNoteOpen && (
          <div className="surprise-note" role="status">
            <div className="surprise-note__copy">
              <span className="surprise-note__icon" aria-hidden="true">💌</span>
              <p>
                Selama bertahun tahun kita bersama, banyak memori indah telah kita ukir berdua. Aku harap kita bisa terus bersama samapai tua nanti.
                dua tiga ikan goseng, i lopyuu gosengg
              </p>
              <strong>With all our love, always ♡</strong>
            </div>
            <StickerSlot
              className="sticker-slot--peek"
              fileName="stitch3.jpg"
              alt="A small Stitch birthday sticker"
            />
          </div>
        )}
      </div>
      <div className="hero__art">
        <div className="cake" role="img" aria-label="Birthday cake illustration">
          <div className="cake__candle"><span /></div>
          <div className="cake__top" />
          <div className="cake__body">
            <span className="cake__icing" />
            <span className="cake__sprinkle cake__sprinkle--one" />
            <span className="cake__sprinkle cake__sprinkle--two" />
            <span className="cake__sprinkle cake__sprinkle--three" />
          </div>
          <div className="cake__plate" />
        </div>
        <span className="hero__art-flower hero__art-flower--one" aria-hidden="true">✿</span>
        <span className="hero__art-flower hero__art-flower--two" aria-hidden="true">✿</span>
        <StickerSlot
          className="sticker-slot--hero"
          fileName="stitch2.jpg"
          alt="A waving Stitch birthday sticker"
        />
      </div>
    </section>
  )
}
