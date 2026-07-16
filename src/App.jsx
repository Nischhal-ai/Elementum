import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import ImageTextSection from './components/ImageTextSection/ImageTextSection.jsx'
import OfferSection from './components/OfferSection/OfferSection.jsx'
import TestimonialSection from './components/TestimonialSection/TestimonialSection.jsx'
import Newsletter from './components/Newsletter/Newsletter.jsx'
import Footer from './components/Footer/Footer.jsx'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <ImageTextSection
          id="studio"
          layout="text-left"
          eyebrow=""
          heading={[
            { text: 'Tomorrow should ', style: 'underline' },
            { text: 'be better than ', style: 'plain' },
            { text: 'today', style: 'highlight-mint' },
          ]}
          body="We are a team of strategists, designers communicators, researchers. Together, we belive that progress only happens when you refuse to play things safe."
          image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=800&auto=format&fit=crop"
          imageAlt="Two colleagues shaking hands in a meeting room"
          accent="triangle-right"
        />

        <ImageTextSection
          id="services"
          layout="image-left"
          heading={[
            { text: 'See ', style: 'highlight-mint' },
            { text: 'how we can', style: 'plain' },
            { text: 'help you ', style: 'plain', newLine: true },
            { text: 'progress', style: 'underline' },
          ]}
          body="We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design digital, comms and social research."
          image="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800&auto=format&fit=crop"
          imageAlt="Two colleagues collaborating over a laptop"
          accent="triangle-left"
        />

        <OfferSection />

        <TestimonialSection />

        <Newsletter />
      </main>

      <Footer />
    </>
  )
}

export default App
