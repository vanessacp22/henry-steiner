import { useCallback, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { FeaturedWork } from './components/sections/FeaturedWork';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { VideoModal } from './components/media/VideoModal';

export default function App() {
  // Single source of truth for the lazy video modal. Null = closed.
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const openVideo = useCallback((url: string) => setActiveVideo(url), []);
  const closeVideo = useCallback(() => setActiveVideo(null), []);

  return (
    <>
      {/* Subtle film grain overlays the whole page */}
      <div className="film-grain" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero onWatchReel={openVideo} />
        <FeaturedWork onPlay={openVideo} />
        <About />
        <Contact />
      </main>

      <Footer />

      <VideoModal url={activeVideo} onClose={closeVideo} />
    </>
  );
}
