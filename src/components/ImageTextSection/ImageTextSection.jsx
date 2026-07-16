import './ImageTextSection.css'

const styleClassMap = {
  underline: 'text-underline',
  'highlight-mint': 'text-highlight-mint',
  'highlight-pink': 'text-highlight-pink',
  plain: '',
}

function ArrowIcon() {
  return (
    <svg width="26" height="10" viewBox="0 0 26 10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 5H25M25 5L20 1M25 5L20 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ImageTextSection({ id, layout, heading, body, image, imageAlt, accent }) {
  const imageFirst = layout === 'image-left'

  const media = (
    <div className={`its__media its__media--${accent}`}>
      <div className="its__circle">
        <img src={image} alt={imageAlt} loading="lazy" />
      </div>
      <div className="its__triangle" aria-hidden="true" />
    </div>
  )

  const text = (
    <div className="its__text">
      <h2 className="its__heading">
        {heading.map((seg, i) => (
          <span key={i}>
            {seg.newLine && <br />}
            <span className={styleClassMap[seg.style]}>{seg.text}</span>{' '}
          </span>
        ))}
      </h2>
      <p className="its__body">{body}</p>
      <a href="#contact" className="eyebrow-link its__cta">
        Read more <ArrowIcon />
      </a>
    </div>
  )

  return (
    <section id={id} className="its">
      <div className="container its__inner">
        {imageFirst ? (
          <>
            {media}
            {text}
          </>
        ) : (
          <>
            {text}
            {media}
          </>
        )}
      </div>
    </section>
  )
}

export default ImageTextSection
