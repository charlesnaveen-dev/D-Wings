import { PRODUCTS } from './products';

export const CATEGORIES = [
  {
    id: "all",
    slug: "all",
    name: "All Collections",
    shortName: "All Couture",
    tagline: "Explore our curated couture & custom creations",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "bridal-aari",
    slug: "bridal-aari",
    name: "Bridal & Aari Couture",
    shortName: "Bridal & Aari",
    tagline: "Handcrafted heirloom bridal pieces with signature Aari threadwork",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
    description: "Exquisite bridal lehengas, bridal blouses, and reception ensembles adorned with meticulous Aari and Zardozi artistry."
  },
  {
    id: "designer-blouses",
    slug: "designer-blouses",
    name: "Designer Blouses",
    shortName: "Blouses",
    tagline: "Custom-sculpted bespoke blouses with artisan embellishments",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
    description: "Every cut, neck silhouette, and back-knot sculpted precisely to complement your silk sarees and couture drapes."
  },
  {
    id: "saree-frocks",
    slug: "saree-frocks",
    name: "Saree Frocks & Gowns",
    shortName: "Saree Frocks",
    tagline: "Modern pre-pleated silhouettes blending saree grace with gown drama",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85",
    description: "Effortless festive elegance designed for modern celebrations, cocktail soirees, and red-carpet moments."
  },
  {
    id: "kurthi-sets",
    slug: "kurthi-sets",
    name: "Kurthi Sets",
    shortName: "Kurthi Sets",
    tagline: "Refined ethnic coordinates tailored in pure silks & organza",
    image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&w=1000&q=85",
    description: "Bespoke three-piece kurthi suits, anarkalis, and tunic coordinates handcrafted for festive occasions."
  },
  {
    id: "fashion-shows",
    slug: "fashion-shows",
    name: "Fashion Shows & Events",
    shortName: "Runway & Events",
    tagline: "High-concept couture garments tailored for runways and major events",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85",
    description: "Dramatic silhouettes, architectural capes, and runway showpieces created for fashion showcases and stage."
  }
];

export const OCCASIONS = [
  {
    id: "occ-bridal",
    title: "Bridal & Muhurtham",
    subtitle: "Heirloom Aari & Zardozi",
    category: "bridal-aari",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "occ-sangeet",
    title: "Sangeet & Cocktail",
    subtitle: "Pre-Pleated Saree Gowns",
    category: "saree-frocks",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "occ-festive",
    title: "Festive Heritage",
    subtitle: "Silks, Blouses & Kurthis",
    category: "kurthi-sets",
    image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "occ-runway",
    title: "Runway & Showstoppers",
    subtitle: "Custom Stage Couture",
    category: "fashion-shows",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85"
  }
];

export const getCategoryItemCount = (categoryId) => {
  if (categoryId === 'all') return PRODUCTS.length;
  return PRODUCTS.filter((p) => p.category === categoryId).length;
};
