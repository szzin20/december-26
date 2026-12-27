import { wishes } from '../data/wishes.js'

export default function Wishes() {
  return (
    <section className="section wishes" id="wishes">
      <div className="section__heading">
        <p className="eyebrow">A few words from your people</p>
        <h2>Wrapped up in love</h2>
        <p className="section__intro">
          A little reminder of how many hearts you’ve made happier.
        </p>
      </div>
      <div className="wish-grid">
        {wishes.map((wish) => (
          <article className="wish-card" key={wish.name}>
            <span className="wish-card__avatar">{wish.initials}</span>
            <p className="wish-card__message">“{wish.message}”</p>
            <div>
              <h3>{wish.name}</h3>
              <p className="wish-card__relationship">{wish.relationship}</p>
            </div>
            <span className="wish-card__heart" aria-hidden="true">♡</span>
          </article>
        ))}
      </div>
    </section>
  )
}
