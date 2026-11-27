import { FeaturesSection } from './components/FeaturesSection'
import { FinalCtaSection } from './components/FinalCtaSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { HowItWorksSection } from './components/HowItWorksSection'
import { Navbar } from './components/Navbar'
import { ProblemSolutionSection } from './components/ProblemSolutionSection'
import { ProductShowcaseSection } from './components/ProductShowcaseSection'

export function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-orange-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <HeroSection />
        <ProblemSolutionSection />
        <FeaturesSection />
        <HowItWorksSection />
        <ProductShowcaseSection />
        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
