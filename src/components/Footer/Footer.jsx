import './Footer.css'

const COLUMNS = [
  {
    title: 'Company',
    links: ['Home', 'Studio', 'Service', 'Blog'],
  },
  {
    title: 'Terms & Policies',
    links: ['Privacy Policy', 'Terms & Conditions', 'Explore', 'Accessibility'],
  },
  {
    title: 'Follow Us',
    links: ['Instagram', 'LinkedIn', 'Youtube', 'Twitter'],
  },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        {COLUMNS.map((col) => (
          <div key={col.title} className="footer__col">
            <h3 className="footer__col-title">{col.title}</h3>
            <ul>
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#top">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer__col">
          <h3 className="footer__col-title">Get in Touch</h3>
          <address className="footer__address">
            1498w Fluton ste, STE 2D Chicgo, IL 63867.
            <br />
            <a href="tel:+11234567890">(123) 456 7890</a>
            <br />
            <a href="mailto:info@elementum.com">info@elementum.com</a>
          </address>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>&copy; {new Date().getFullYear()} Elementum. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
