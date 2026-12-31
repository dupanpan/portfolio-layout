import { useState } from 'react'
import AboutSection from './components/AboutSection'
import CaseStudies from './components/CaseStudies'
import ContactSection from './components/ContactSection'
import EducationSection from './components/EducationSection'
import HeroSection from './components/HeroSection'
import ProjectShowcase from './components/ProjectShowcase'
import SectionDivider from './components/SectionDivider'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import VideoDialog from './components/VideoDialog'
import WorkExperience from './components/WorkExperience'
import useRevealOnScroll from './hooks/useRevealOnScroll'

export default function App() {
  const [activeVideo, setActiveVideo] = useState(null)
  useRevealOnScroll()

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <ProjectShowcase
          isPaused={activeVideo !== null}
          onPlay={setActiveVideo}
        />
        <AboutSection />
        <SectionDivider />
        <WorkExperience />
        <CaseStudies onPlay={setActiveVideo} />
        <EducationSection />
        <ContactSection />
      </main>

      <SiteFooter />
      <VideoDialog
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </>
  )
}
