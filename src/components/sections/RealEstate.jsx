import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getRealEstateProjects } from '../../services/api';
import '../../styles/realestate.css';

const RealEstate = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    getRealEstateProjects().then(data => setProjects(data));
  }, []);

  return (
    <section id="real-estate" className="section-padding">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          Projets Exclusifs
        </motion.h2>
        
        <div className="grid-layout">
          {projects.map((project) => (
            <motion.article 
              key={project.id} 
              className="project-card"
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="card-image">
                <img src={project.img} alt={project.title} loading="lazy" />
                <span className="badge">{project.tag}</span>
              </div>
              <div className="card-content">
                <h3>{project.title}</h3>
                <p className="price">{project.price}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RealEstate;