// C'est ici que la magie opère.
// Pour passer en production WP, on remplace simplement les retours statiques par des fetch().

const MOCK_DATA = {
  marketing: [
    { id: 1, title: "Stratégie SEO/SEA", desc: "Maximisez votre visibilité avec une approche data-driven.", icon: "🚀" },
    { id: 2, title: "Branding Futuriste", desc: "Identité visuelle impactante pour le Web3 et l'immobilier.", icon: "💎" }
  ],
  realEstate: [
    { id: 101, title: "Villa Neo-Horizon", price: "2.5M€", img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1600", tag: "Luxe" },
    { id: 102, title: "Penthouse Cyber-Loft", price: "1.2M€", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600", tag: "Exclusif" }
  ],
  skills: [
    { tech: "PHP", level: 90 },
    { tech: "HTML/CSS", level: 95 },
    { tech: "JavaScript (ES6+)", level: 90 },
    { tech: "React / Headless WP", level: 85 }
  ]
};

export const getMarketingServices = async () => {
  // Simulation latence réseau
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_DATA.marketing), 300));
};

export const getRealEstateProjects = async () => {
  return new Promise((resolve) => resolve(MOCK_DATA.realEstate));
};

export const getSkills = async () => {
  return new Promise((resolve) => resolve(MOCK_DATA.skills));
};