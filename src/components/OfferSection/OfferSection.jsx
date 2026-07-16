import './OfferSection.css'

const OFFERS = [
  {
    label: 'Office of multiple interest content',
    title: 'Colaborative & partnership',
  },
  {
    label: 'The hanger US Air force digital experimental',
    title: 'We talk about our weight',
  },
  {
    label: 'Delta faucet content, social, digital',
    title: 'Piloting digital confidence',
  },
]

function ArrowIcon() {
  return (
    <svg width="26" height="10" viewBox="0 0 26 10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 5H25M25 5L20 1M25 5L20 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function OfferSection() {
  return (
    <section id="faqs" className="offer">
      <div className="container">
        <div className="offer__head">
          <h2 className="offer__heading">
            What we <span className="text-highlight-mint">can</span>
            <br />
            offer you!
          </h2>
          <svg className="offer__squiggle" viewBox="0 0 260 90" fill="none" aria-hidden="true">
            <path
              d="M2 8C40 4 60 40 100 40C150 40 150 4 200 4C230 4 240 40 258 60"
              stroke="#ef6a5d"
              strokeWidth="2"
            />
          </svg>
        </div>

        <ul className="offer__list">
          {OFFERS.map((offer) => (
            <li key={offer.title} className="offer__row">
              <span className="offer__label">{offer.label}</span>
              <span className="offer__title">{offer.title}</span>
              <a href="#contact" className="offer__arrow" aria-label={`Learn more about ${offer.title}`}>
                <ArrowIcon />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default OfferSection
