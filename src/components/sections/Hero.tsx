import { Play, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { DecorativeCurve } from '../ui/DecorativeCurve';
import { profile } from '../../data/profile';
import { asset } from '../../utils/assets';

interface HeroProps {
  onWatchReel: (url: string) => void;
}

/**
 * Cinematic hero: oversized stacked headline on the left, black-and-white
 * portrait on the right, with sweeping pink SVG curves layered between them.
 */
export function Hero({ onWatchReel }: HeroProps) {
  const reduce = useReducedMotion();
  const [line1, line2, line3] = profile.headlineLines;

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };
  // When reduced motion is preferred, items start and end fully visible.
  const item: Variants = reduce
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
        },
      };

  return (
    <section
      id="top"
      className="relative flex min-h-[82svh] items-center overflow-hidden bg-ink pt-24 pb-10"
    >
      {/* Decorative sweeping curves behind the portrait */}
      <DecorativeCurve
        variant="hero"
        animate
        className="pointer-events-none absolute right-0 top-0 h-full w-2/3 opacity-90"
      />

      <Container className="relative grid items-center gap-10 lg:grid-cols-2">
        {/* Left: headline + copy */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10"
        >
          <motion.h1
            variants={item}
            className="headline text-ivory text-[clamp(3rem,8.5vw,6.5rem)]"
          >
            <span className="block">{line1}</span>
            <span className="block italic text-pink">{line2}</span>
            <span className="block">{line3}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="eyebrow mt-6 max-w-md text-sm text-ivory/80"
          >
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <Button
              variant="solid"
              icon={<Play size={16} fill="currentColor" />}
              onClick={() => onWatchReel(profile.reelUrl)}
            >
              Watch Reel
            </Button>
            <Button
              variant="outline"
              href="#work"
              icon={<ArrowRight size={16} />}
            >
              View Work
            </Button>
          </motion.div>
        </motion.div>

        {/* Right: portrait */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-0 justify-self-center lg:justify-self-end"
        >
          <img
            src={asset('images/placeholder-portrait.svg')}
            alt="Portrait of Henry Steiner (placeholder image)"
            className="w-full max-w-[16rem] rounded-card object-cover grayscale sm:max-w-xs lg:max-w-sm"
            width={480}
            height={600}
          />
        </motion.div>
      </Container>
    </section>
  );
}
