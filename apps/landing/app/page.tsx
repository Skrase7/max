import { HeroSection } from "./components/hero-section/hero-section"
import { LandingFooter } from "./components/landing-footer/landing-footer"
import { LandingHeader } from "./components/landing-header/landing-header"
import { RequestSection } from "./components/request-section/request-section"
import { WorkflowSection } from "./components/workflow-section/workflow-section"

export default function LandingPage() {
  return (
    <>
      <LandingHeader />
      <main id="home">
        <HeroSection />
        <WorkflowSection />
        <RequestSection />
      </main>
      <LandingFooter />
    </>
  )
}
