import { useState } from 'react'
import AboutSection from './components/AboutSection'
import CaseStudies from './components/CaseStudies'
import ContactSection from './components/ContactSection'
import EducationSection from './components/EducationSection'
import HeroSection from './components/HeroSection'
import ProjectShowcase from './components/ProjectShowcase'
import SectionDivider from './components/SectionDivider'
import Services from './components/Services'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import VideoDialog from './components/VideoDialog'
import WorkExperience from './components/WorkExperience'

export default function App() {
  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <ProjectShowcase onPlay={setActiveVideo} />
        <AboutSection />
        <SectionDivider />
        <WorkExperience />
        <CaseStudies onPlay={setActiveVideo} />
        <Services />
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
