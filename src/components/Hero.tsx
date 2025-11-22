import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useEffect, useState } from 'react';
import ShaderCanvas from './ShaderCanvas';
import './Hero.css';

const heroEase = [0.16, 1, 0.3, 1] as const;
const contentEase = [0.19, 1, 0.22, 1] as const;
const INTRO_DURATION_MS = 2000;

const shaderVariants: Variants = {
  hidden: { scale: 1.2, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.8, ease: heroEase } },
};

const contentVariants: Variants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, delay: 0.3, ease: contentEase },
  },
};

export const Hero = () => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), INTRO_DURATION_MS - 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero" aria-label="Accretion shader landing page">
      <motion.div
        className="hero__shader"
        variants={shaderVariants}
        initial="hidden"
        animate="visible"
      >
        <ShaderCanvas />
        <div className="hero__shader-glow" aria-hidden="true" />
      </motion.div>

      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate={isReady ? 'visible' : 'hidden'}
        className="hero__content"
      >
        <div className="hero__card">
          <p className="hero__eyebrow">Welcome</p>
          <h1 className="hero__title">Sebastian Lopez</h1>
          <p className="hero__body">
            Experience the beauty of procedural art through interactive shader experiences.
            Dive into an ambient study of motion, texture, and synthetic depth.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

