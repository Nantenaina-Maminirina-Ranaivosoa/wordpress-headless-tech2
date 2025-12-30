import { motion } from 'framer-motion';
import '../../styles/header.css'; // CSS pur spécifique

const Header = () => {
  return (
    <motion.header 
      className="site-header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container header-inner">
        <div className="logo">NEXUS<span className="dot">.</span>DEV</div>
        <nav>
          <ul>
            <li><a href="#marketing">Marketing</a></li>
            <li><a href="#real-estate">Immobilier</a></li>
            <li><a href="#skills">Compétences</a></li>
          </ul>
        </nav>
        <button className="btn-primary">Contact</button>
      </div>
    </motion.header>
  );
};

export default Header;