import './Hero.css'

const AVATARS = [
  { img: 'https://i.pravatar.cc/160?img=13', size: 'sm', label: 'Team member portrait' },
  { img: 'https://i.pravatar.cc/160?img=14', size: 'sm', label: 'Team member portrait' },
  { img: 'https://i.pravatar.cc/160?img=33', size: 'lg', label: 'Team member portrait' },
  { img: 'https://i.pravatar.cc/160?img=52', size: 'sm', label: 'Team member portrait' },
  { img: 'https://i.pravatar.cc/160?img=68', size: 'md', label: 'Team member portrait' },
  { img: 'https://i.pravatar.cc/160?img=15', size: 'md', label: 'Team member portrait' },
  { img: 'https://i.pravatar.cc/160?img=59', size: 'lg', label: 'Team member portrait' },
  { img: 'https://i.pravatar.cc/160?img=65', size: 'md', label: 'Team member portrait' },
]

function Hero() {
  return (
    <section className="hero">
      <div className="hero__squiggle" aria-hidden="true">
        <svg viewBox="0 0 120 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 10C60 40 120 70 70 100C20 130 90 150 50 180C20 200 40 210 20 220"
            stroke="#16171a" strokeWidth="2" />
          <path d="M90 20C55 48 110 75 65 105C22 133 85 155 48 185"
            stroke="#ef6a5d" strokeWidth="2" opacity="0.55" />
        </svg>
      </div>

      <div className="hero__blob" aria-hidden="true">
        <svg viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M40 2C58 2 78 22 78 46C78 68 56 88 34 88C14 88 2 66 2 44C2 22 20 2 40 2Z" fill="#8266ef" />
        </svg>
      </div>

      <div className="container hero__inner">
        <h1 className="hero__heading">
          The <span className="text-underline">thinkers</span> and doers were{' '}
          <span className="text-highlight-pink">changing</span> the{' '}
          <span className="text-highlight-mint">status</span> Quo with
        </h1>

        <p className="hero__subtext">
          We are a team of strategists, designers communicators, researchers. Together,
          we belive that progress only happens when you refuse to play things safe.
        </p>

        <ul className="hero__avatars" aria-label="Photos of our team members">
          {AVATARS.map((a, i) => (
            <li key={i} className={`hero__avatar hero__avatar--${a.size}`}>
              <img src={a.img} alt={a.label} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Hero
