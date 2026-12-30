import AboutSection from './components/AboutSection'
import CaseStudies from './components/CaseStudies'
import ContactSection from './components/ContactSection'
import HeroSection from './components/HeroSection'
import ProjectShowcase from './components/ProjectShowcase'
import SectionDivider from './components/SectionDivider'
import Services from './components/Services'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import WorkExperience from './components/WorkExperience'

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <ProjectShowcase />
        <AboutSection />
        <SectionDivider />
        <WorkExperience />
        <CaseStudies />
        <Services />
        <ContactSection />
      </main>

      <SiteFooter />
    </>
  )
}
