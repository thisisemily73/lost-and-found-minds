import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { scrollToSection } from '../utils/scroll'
import { Footer } from '../components/Footer'
import { Hero } from '../sections/Hero'
import { OurStory } from '../sections/OurStory'
import { OurGoal } from '../sections/OurGoal'
import { Events } from '../sections/Events'
import { SupportUs } from '../sections/SupportUs'

// The whole site is one scrolling page. Reorder sections here.
export function Home() {
  // If someone opens a link like site.com/#/events, scroll to that section.
  const { section } = useParams()
  useEffect(() => {
    if (section) scrollToSection(section)
  }, [section])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <OurStory />
        <OurGoal />
        <Events />
        <SupportUs />
      </main>
      <Footer />
    </>
  )
}
