import { PRODUCTS } from './products';

export const CATEGORIES = [
  {
    id: "all",
    slug: "all",
    name: "All Collections",
    shortName: "All Couture",
    tagline: "Explore our curated couture & custom creations",
    description: "Handcrafted bridal lehengas, bespoke blouses, and pre-pleated couture in Coimbatore.",
    image: "https://images.pexels.com/photos/35059564/pexels-photo-35059564.jpeg?auto=compress&cs=tinysrgb&w=1200",
    heroImage: "https://images.pexels.com/photos/28941552/pexels-photo-28941552.jpeg?auto=compress&cs=tinysrgb&w=2000",
    heroAlign: "left",
    heroPosition: "object-[50%_55%]",
  },
  {
    id: "bridal-aari",
    slug: "bridal-aari",
    name: "Bridal & Aari Couture",
    shortName: "Bridal & Aari",
    tagline: "Handcrafted heirloom bridal pieces with signature Aari threadwork",
    image: "https://images.pexels.com/photos/28428049/pexels-photo-28428049.jpeg?auto=compress&cs=tinysrgb&w=1000",
    heroImage: "https://images.pexels.com/photos/28941551/pexels-photo-28941551.jpeg?auto=compress&cs=tinysrgb&w=2000",
    heroAlign: "left",
    heroPosition: "object-[50%_58%]",
    description: "Heirloom bridal lehengas and reception ensembles crafted with Aari and Zardozi artistry."
  },
  {
    id: "designer-blouses",
    slug: "designer-blouses",
    name: "Designer Blouses",
    shortName: "Blouses",
    tagline: "Custom-sculpted bespoke blouses with artisan embellishments",
    image: "/assets/catalog/cat-designer-blouse.jpg",
    heroImage: "/assets/catalog/hero-designer-blouses.jpg",
    heroAlign: "right",
    heroPosition: "object-[50%_6%]",
    description: "Custom-sculpted necklines, tassels, and Aari sleeves tailored to silk sarees."
  },
  {
    id: "saree-frocks",
    slug: "saree-frocks",
    name: "Saree Frocks & Gowns",
    shortName: "Saree Frocks",
    tagline: "Modern pre-pleated silhouettes blending saree grace with gown drama",
    image: "https://images.pexels.com/photos/11629757/pexels-photo-11629757.jpeg?auto=compress&cs=tinysrgb&w=1000",
    heroImage: "https://images.pexels.com/photos/11629759/pexels-photo-11629759.jpeg?auto=compress&cs=tinysrgb&w=2000",
    heroAlign: "right",
    heroPosition: "object-[50%_48%]",
    description: "Effortless festive elegance designed for modern celebrations, cocktail soirees, and red-carpet moments."
  },
  {
    id: "kurthi-sets",
    slug: "kurthi-sets",
    name: "Kurthi Sets",
    shortName: "Kurthi Sets",
    tagline: "Refined ethnic coordinates tailored in pure silks & organza",
    image: "https://images.pexels.com/photos/33824985/pexels-photo-33824985.jpeg?auto=compress&cs=tinysrgb&w=1000",
    heroImage: "https://images.pexels.com/photos/19271173/pexels-photo-19271173.jpeg?auto=compress&cs=tinysrgb&w=2000",
    heroAlign: "left",
    heroPosition: "object-[50%_12%]",
    description: "Three-piece Chanderi silk kurthi suits and festive tunics handcrafted to measure."
  },
  {
    id: "fashion-shows",
    slug: "fashion-shows",
    name: "Fashion Shows & Events",
    shortName: "Runway & Events",
    tagline: "High-concept couture garments tailored for runways and major events",
    image: "/assets/catalog/golden-couture-runway.jpg",
    heroImage: "/assets/catalog/hero-fashion-shows.jpg",
    heroAlign: "left",
    heroPosition: "object-[50%_14%]",
    description: "Dramatic silhouettes, architectural capes, and runway showpieces created for fashion showcases and stage."
  }
];

export const OCCASIONS = [
  {
    id: "occ-bridal",
    title: "Bridal & Muhurtham",
    subtitle: "Heirloom Aari & Zardozi",
    category: "bridal-aari",
    image: "https://images.pexels.com/photos/28428044/pexels-photo-28428044.jpeg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    id: "occ-sangeet",
    title: "Sangeet & Cocktail",
    subtitle: "Pre-Pleated Saree Gowns",
    category: "saree-frocks",
    image: "https://images.pexels.com/photos/11629760/pexels-photo-11629760.jpeg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    id: "occ-festive",
    title: "Festive Heritage",
    subtitle: "Silks, Blouses & Kurthis",
    category: "kurthi-sets",
    image: "/assets/catalog/occ-festive-emerald-silk.jpg"
  },
  {
    id: "occ-runway",
    title: "Runway & Showstoppers",
    subtitle: "Custom Stage Couture",
    category: "fashion-shows",
    image: "https://images.pexels.com/photos/32994041/pexels-photo-32994041.jpeg?auto=compress&cs=tinysrgb&w=1200"
  }
];

export const getCategoryItemCount = (categoryId) => {
  if (categoryId === 'all') return PRODUCTS.length;
  return PRODUCTS.filter((p) => p.category === categoryId).length;
};
