import StickerSlot from './StickerSlot.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__star" aria-hidden="true">✳</span>
      <div className="footer__closing">
        <p>Dariku untukmu</p>
        <StickerSlot
          className="sticker-slot--footer"
          fileName="stitch1.jpg"
          alt="A little Stitch footer sticker"
        />
      </div>
      <span className="footer__signature">Made with love ♡</span>
    </footer>
  )
}
