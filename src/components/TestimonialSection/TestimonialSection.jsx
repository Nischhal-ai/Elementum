import './TestimonialSection.css'

const LEFT_AVATARS = [
  { img: 'https://i.pravatar.cc/160?img=51', size: 'sm', pos: 'l1' },
  { img: 'https://i.pravatar.cc/160?img=11', size: 'sm', pos: 'l2' },
  { img: 'https://i.pravatar.cc/160?img=32', size: 'lg', pos: 'l3' },
  { img: 'https://i.pravatar.cc/160?img=60', size: 'sm', pos: 'l4' },
]

const RIGHT_AVATARS = [
  { img: 'https://i.pravatar.cc/160?img=12', size: 'md', pos: 'r1' },
  { img: 'https://i.pravatar.cc/160?img=8', size: 'md', pos: 'r2' },
  { img: 'https://i.pravatar.cc/160?img=17', size: 'sm', pos: 'r3' },
  { img: 'https://i.pravatar.cc/160?img=53', size: 'lg', pos: 'r4' },
]

function TestimonialSection() {
  return (
    <section id="contact" className="testimonial">
      <div className="container testimonial__inner">
        <h2 className="testimonial__heading">
          <span className="text-highlight-mint">What</span> our customer
          <br />
          says <span className="text-underline">About Us</span>
        </h2>

        <div className="testimonial__stage">
          <ul className="testimonial__cluster testimonial__cluster--left" aria-hidden="true">
            {LEFT_AVATARS.map((a) => (
              <li key={a.pos} className={`testimonial__avatar testimonial__avatar--${a.size} is-${a.pos}`}>
                <img src={a.img} alt="" loading="lazy" />
              </li>
            ))}
          </ul>

          <blockquote className="testimonial__card">
            <span className="testimonial__quote-mark" aria-hidden="true">&ldquo;</span>
            <p>
              Elementum delivered the site within the timeline as they requested. In the
              end, the client found a 50% increase in traffic within days since its
              launch. They also had an impressive ability to use technologies that the
              company hasn&apos;t used, which have also proved to be easy to use and reliable
            </p>
            <span className="testimonial__quote-mark testimonial__quote-mark--end" aria-hidden="true">&rdquo;</span>
          </blockquote>

          <ul className="testimonial__cluster testimonial__cluster--right" aria-hidden="true">
            {RIGHT_AVATARS.map((a) => (
              <li key={a.pos} className={`testimonial__avatar testimonial__avatar--${a.size} is-${a.pos}`}>
                <img src={a.img} alt="" loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default TestimonialSection
