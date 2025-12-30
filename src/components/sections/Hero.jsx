import { motion } from 'framer-motion';
import '../../styles/hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-bg-glow"></div> {/* Effet de lumière CSS */}
      <div className="container hero-content">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Architecte Digital <br />
          <span className="text-gradient">Immobilier & Tech</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Fusionner la puissance de WordPress Headless et l'élégance de React.
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;