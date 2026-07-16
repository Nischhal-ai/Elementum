import { useState } from 'react'
import './Newsletter.css'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section className="newsletter">
      <div className="newsletter__blob" aria-hidden="true">
        <svg viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M40 2C58 2 78 22 78 46C78 68 56 88 34 88C14 88 2 66 2 44C2 22 20 2 40 2Z" fill="#8266ef" />
        </svg>
      </div>

      <svg className="newsletter__arrows" viewBox="0 0 120 60" fill="none" aria-hidden="true">
        <path d="M20 2C24 22 18 40 12 56" stroke="#ef6a5d" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <path d="M50 2C54 24 46 42 40 58" stroke="#ef6a5d" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
            <path d="M0 0L8 4L0 8Z" fill="#ef6a5d" />
          </marker>
        </defs>
      </svg>

      <div className="container newsletter__inner">
        <h2 className="newsletter__heading">Subscribe to our newsletter</h2>
        <p className="newsletter__subtext">To make your stay special and even more memorable</p>

        {submitted ? (
          <p className="newsletter__success" role="status">Thanks — you're on the list.</p>
        ) : (
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <label htmlFor="newsletter-email" className="visually-hidden">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="newsletter__input"
            />
            <button type="submit" className="newsletter__button">Subscribe Now</button>
          </form>
        )}
      </div>
    </section>
  )
}

export default Newsletter
