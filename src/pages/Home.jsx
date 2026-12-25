import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { scrollToSection } from '../utils/scroll'
import { Footer } from '../components/Footer'
import { Hero } from '../sections/Hero'
import { OurStory } from '../sections/OurStory'
import { OurGoal } from '../sections/OurGoal'
import { Events } from '../sections/Events'
import { OurTeam } from '../sections/OurTeam'
import { SupportUs } from '../sections/SupportUs'
// Memory Wall is switched off for now. To bring it back, un-comment this import and
// the <MemoryWall /> line below, and add { id: 'memories', label: 'Memory Wall' } to navLinks in site.js.
// import { MemoryWall } from '../sections/MemoryWall'
import { ButterflyDivider } from '../components/ButterflyDivider'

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
        <OurGoal />
        <OurStory />
        <ButterflyDivider />
        {/* <MemoryWall /> */}
        <OurTeam />
        <Events />
        <SupportUs />
      </main>
      <Footer />
    </>
  )
}
