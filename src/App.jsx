import React, { useState, useEffect, lazy, Suspense } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import WelcomeIntro from "./components/WelcomeIntro";
import RoyalBookOpening from "./components/RoyalBookOpening";
import { MarigoldToran } from "./components/RoyalOrnaments";
import FallingPetals from "./components/FallingPetals";
import ParallaxBackdrop from "./components/ParallaxBackdrop";
import InvitationHero from "./components/InvitationHero";
import MusicPlayer from "./components/MusicPlayer";

// Lazy-load below-the-fold sections for ultra-fast initial load
const RoyalScrollReveal = lazy(() => import("./components/RoyalScrollReveal"));
const CountdownSection = lazy(() => import("./components/CountdownSection"));
const FestivitiesCarousel = lazy(
  () => import("./components/FestivitiesCarousel")
);
const StoryCarousel = lazy(() => import("./components/StoryCarousel"));
const ReceptionVenueSection = lazy(
  () => import("./components/ReceptionVenueSection")
);

export default function App() {
  const [stage, setStage] = useState("intro");

  // Prefetch lazy section chunks gently while the book is on screen so transitioning has zero CPU/audio hiccup
  useEffect(() => {
    if (stage !== "book") return;
    const prefetch = () => {
      import("./components/RoyalScrollReveal");
      import("./components/CountdownSection");
      import("./components/FestivitiesCarousel");
      import("./components/StoryCarousel");
      import("./components/ReceptionVenueSection");
    };
    const id =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(prefetch)
        : setTimeout(prefetch, 600);
    return () => {
      if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(id);
      } else {
        clearTimeout(id);
      }
    };
  }, [stage]);

  const handleReplayBook = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setStage("book");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF3EB] text-[#3A0712] relative overflow-x-hidden">
        {/* Persistent floating Beanie - Piano Version player */}
        <MusicPlayer />

        {/* Stage 1 & 2: Centered Welcome Intro -> Realistic 3D Book Opening */}
        <AnimatePresence mode="wait">
          {stage === "intro" && (
            <WelcomeIntro key="intro" onComplete={() => setStage("book")} />
          )}
          {stage === "book" && (
            <RoyalBookOpening
              key="book"
              onOpened={() => setStage("invitation")}
            />
          )}
        </AnimatePresence>

        {/* Stage 3: Full Luxury Scrollable Wedding Invitation */}
        {stage === "invitation" && (
          <motion.div
            key="invitation-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <MarigoldToran />
            <ParallaxBackdrop />
            <FallingPetals density={20} />

            <main className="relative z-10">
              <InvitationHero />
              <Suspense fallback={null}>
                <RoyalScrollReveal />
                <CountdownSection />
                <FestivitiesCarousel />
                <StoryCarousel />
                <ReceptionVenueSection onReplayBook={handleReplayBook} />
              </Suspense>
            </main>
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
}
