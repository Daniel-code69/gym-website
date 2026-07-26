import { lazy, Suspense } from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import ScrollToTop from '../components/layout/ScrollToTop'

const Hero = lazy(() => import('../components/sections/Hero'))
const About = lazy(() => import('../components/sections/About'))
const WhyChooseUs = lazy(() => import('../components/sections/WhyChooseUs'))
const Membership = lazy(() => import('../components/sections/Membership'))
const Trainers = lazy(() => import('../components/sections/Trainers'))
const WorkoutPrograms = lazy(() => import('../components/sections/WorkoutPrograms'))
const BMICalculator = lazy(() => import('../components/sections/BMICalculator'))
const ClassSchedule = lazy(() => import('../components/sections/ClassSchedule'))
const Gallery = lazy(() => import('../components/sections/Gallery'))
const Testimonials = lazy(() => import('../components/sections/Testimonials'))
const FAQ = lazy(() => import('../components/sections/FAQ'))
const Contact = lazy(() => import('../components/sections/Contact'))

function SectionFallback() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
    </div>
  )
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Suspense fallback={<SectionFallback />}>
          <Hero />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <WhyChooseUs />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <WorkoutPrograms />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Membership />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Trainers />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <BMICalculator />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <ClassSchedule />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Gallery />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <FAQ />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
