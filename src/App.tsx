import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BookingProvider } from './lib/bookingContext';
import { RegionProvider } from './lib/regionContext';
import { Link, RouterProvider, usePathname } from './lib/router';
import { BookingForm, BookingModal } from './components/BookingForm';
import { AnalyticsTracker } from './components/AnalyticsTracker';
import { ChildrenAlphabetStudio } from './components/ChildrenAlphabetStudio';
import { TakeClassPortal } from './components/TakeClassPortal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { EMAIL_DISPLAY, EMAIL_URL, WHATSAPP_DISPLAY } from './data/siteData';
import {
  FloatingWhatsAppButton,
  MotionAndMetaEffect,
  SiteFooter,
  SiteHeader,
} from './components/Layout';
import {
  BenefitsBar,
  CertificatesSection,
  ClassworkExercisesSection,
  ContactSection,
  EnglishProgramsSection,
  GlobalClassroomSection,
  HeroSlider,
  JourneySection,
  KidsAgePathsSection,
  PageTitle,
  ShowcaseMarquee,
  SpokenSkillsSection,
  StoriesSection,
  TeachersSection,
  WhoAreYouSection,
  WhySection,
} from './components/SiteSections';

function HomePage() {
  return (
    <main>
      <HeroSlider />
      <BenefitsBar />
      <ShowcaseMarquee />
      <WhoAreYouSection />
      <div id="programs">
        <EnglishProgramsSection />
        <SpokenSkillsSection />
      </div>
      <JourneySection />
      <StoriesSection tone="muted" />
      <GlobalClassroomSection />
      <TeachersSection />
      <WhySection />
      <ClassworkExercisesSection tone="default" />
      <CertificatesSection />
      <ContactSection />
    </main>
  );
}

function AboutPage() {
  return (
    <main>
      <PageTitle title="Our difference" eyebrow="Why Language Spoken House?" />
      <WhySection />
      <ClassworkExercisesSection tone="muted" />
      <GlobalClassroomSection />
      <ContactSection />
    </main>
  );
}

function CertificatesPage() {
  return (
    <main>
      <PageTitle title="Student achievements" eyebrow="Our proud students" />
      <CertificatesSection />
      <ContactSection />
    </main>
  );
}

function ContactPage() {
  return (
    <main>
      <PageTitle title="Ready to start speaking?" eyebrow="Book your free demo" />
      <section className="section">
        <div className="shell">
          <div className="mx-auto max-w-2xl rounded-2xl border border-primary/25 bg-[#0b0d09]/95 p-5 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
            <span className="eyebrow">Student &amp; Parent Registration</span>
            <h2 className="section-heading !text-2xl sm:!text-3xl">
              Enter Details &amp; Continue on WhatsApp
            </h2>
            <p className="section-intro mb-6">
              Share student name, age, education level, and contact number so our team can book your
              1-day free trial class directly on WhatsApp ({WHATSAPP_DISPLAY}) or via{' '}
              <a href={EMAIL_URL} className="text-primary hover:underline font-medium">
                {EMAIL_DISPLAY}
              </a>
              .
            </p>
            <BookingForm />
          </div>
        </div>
      </section>
      <ContactSection />
      <WhoAreYouSection />
    </main>
  );
}

function EnglishPage() {
  return (
    <main>
      <PageTitle title="English speaking courses" eyebrow="English Speaking Branch" />
      <EnglishProgramsSection />
      <ContactSection />
    </main>
  );
}

function JourneyPage() {
  return (
    <main>
      <PageTitle title="Your learning journey" eyebrow="Simple by design" />
      <JourneySection />
      <ContactSection />
    </main>
  );
}

function KidsProgramPage() {
  return (
    <main>
      <PageTitle title="English Speaking Program for Kids" eyebrow="Ages 4–14" />
      <EnglishProgramsSection onlyKids />
      <KidsAgePathsSection />
      <ContactSection />
    </main>
  );
}

function ProgramsPage() {
  return (
    <main>
      <PageTitle title="Our programs" eyebrow="Find your path" />
      <EnglishProgramsSection />
      <SpokenSkillsSection />
      <ClassworkExercisesSection />
      <ContactSection />
    </main>
  );
}

function StoriesPage() {
  return (
    <main>
      <PageTitle title="Student voices" eyebrow="Confidence you can hear" />
      <StoriesSection />
      <CertificatesSection />
    </main>
  );
}

function TeachersPage() {
  return (
    <main>
      <PageTitle title="Our teachers" eyebrow="Meet your guides" />
      <TeachersSection />
      <WhySection />
      <ClassworkExercisesSection tone="muted" />
      <ContactSection />
    </main>
  );
}

function ChildrenPage() {
  return (
    <main>
      <ChildrenAlphabetStudio />
    </main>
  );
}

function TakeClassPage() {
  return (
    <main>
      <TakeClassPortal />
    </main>
  );
}

function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function renderRoute(pathname: string) {
  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/about':
      return <AboutPage />;
    case '/certificates':
      return <CertificatesPage />;
    case '/contact':
      return <ContactPage />;
    case '/english':
      return <EnglishPage />;
    case '/journey':
      return <JourneyPage />;
    case '/kids-program':
      return <KidsProgramPage />;
    case '/programs':
      return <ProgramsPage />;
    case '/stories':
      return <StoriesPage />;
    case '/teachers':
      return <TeachersPage />;
    case '/children':
      return <ChildrenPage />;
    case '/take-class':
      return <TakeClassPage />;
    default:
      return <NotFoundPage />;
  }
}

function RouteView() {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      >
        {renderRoute(pathname)}
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <RouterProvider>
          <RegionProvider>
            <BookingProvider>
              <AnalyticsTracker />
              <div className="ambient-backdrop" aria-hidden="true" />
              <SiteHeader />
              <RouteView />
              <MotionAndMetaEffect />
              <SiteFooter />
              <FloatingWhatsAppButton />
              <BookingModal />
            </BookingProvider>
          </RegionProvider>
        </RouterProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
