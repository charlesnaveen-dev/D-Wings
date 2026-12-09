/**
 * Centralized Product Catalog for D-wings Fashion
 * 
 * NOTE FOR CLIENT:
 * All product information below can be easily replaced, edited, or expanded.
 * Images, names, prices, categories, and sizing reflect the verified D-wings Instagram specialties:
 * - Bridal & Aari Couture
 * - Designer Blouses
 * - Saree Frocks & Gowns
 * - Kurthi Sets
 * - Fashion Shows & Events Couture
 */

export const PRODUCTS = [
  {
    id: "dw-01",
    sku: "DW-01",
    name: "The Sungam Heritage Aari Bridal Lehenga",
    price: 48500,
    category: "bridal-aari",
    categoryName: "Bridal & Aari Couture",
    badge: "Signature Couture",
    isFeatured: true,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Custom Measure"],
    description: "An opulent crimson and antique gold bridal lehenga crafted with intricate hand-embroidered Aari work and micro-zardozi florets. Tailored meticulously at the D-wings Sungam studio with a scalloped hemline, structured silk blouse, and featherlight organza dupatta.",
    fabric: "Pure Raw Silk with Sheer Tissue Organza Dupatta",
    craftsmanship: "Over 180 hours of hand Aari needlework, dabka work, and sequined cutwork.",
    details: [
      "Signature sweetheart neckline with deep back cut and handcrafted dori latkans",
      "Flared 16-kali skirt structure with double inner cancan layering",
      "Custom fitting with up to 3 trial measurements at our Coimbatore studio",
      "Includes complementary bridal veil styling guidance"
    ],
    care: ["Strictly Dry Clean Only", "Store in muslin cloth away from direct sunlight"]
  },
  {
    id: "dw-02",
    sku: "DW-02",
    name: "Zardozi Blossom Royal Silk Blouse",
    price: 14200,
    category: "designer-blouses",
    categoryName: "Designer Blouses",
    badge: "Bespoke Cut",
    isFeatured: true,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Custom Measure"],
    description: "Hand-embellished silk blouse showcasing traditional peacock and lotus aari motifs enriched with antique nakshi and French knots. Ideal pairing for Kanjeevaram and Banarasi bridal sarees.",
    fabric: "Pure Kanchipuram Mulberry Silk with Butter Crepe Lining",
    craftsmanship: "Precision hand embroidery with brass bullion coils and seed pearls.",
    details: [
      "Deep U-back with artisanal handcrafted beaded tassels",
      "Princess cut with padded cups and side zip closure",
      "Customizable sleeve length (Elbow length / Short sleeve / Cap sleeve)",
      "Tailored to your exact blouse measurements"
    ],
    care: ["Dry clean only", "Iron on reverse silk setting"]
  },
  {
    id: "dw-03",
    sku: "DW-03",
    name: "Aura Drape Organza Saree Frock Gown",
    price: 24800,
    category: "saree-frocks",
    categoryName: "Saree Frocks & Gowns",
    badge: "Studio Exclusive",
    isFeatured: true,
    isNew: false,
    images: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["S", "M", "L", "Custom Measure"],
    description: "A fusion masterpiece uniting the timeless fluidity of a pleated saree pallu with the structured drama of an evening gown. Sculpted in champagne blush shimmer organza with hand-beaded waist cinch.",
    fabric: "Shimmer Italian Organza and Satin Crepe",
    craftsmanship: "Pre-stitched pleating with hand-crystallized waist band and asymmetric shoulder cape.",
    details: [
      "Zero-drape hassle: zip-and-wear design ready in 60 seconds",
      "Structured boned bodice for an elegant silhouette",
      "Flowing floor-length flare with subtle train",
      "Perfect for receptions, sangeets, and cocktail galas"
    ],
    care: ["Specialist dry clean only", "Steam press gently"]
  },
  {
    id: "dw-04",
    sku: "DW-04",
    name: "Marigold Pure Chanderi Kurthi Suit Set",
    price: 16500,
    category: "kurthi-sets",
    categoryName: "Kurthi Sets",
    badge: "Festive Wardrobe",
    isFeatured: true,
    isNew: false,
    images: [
      "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Custom Measure"],
    description: "Three-piece festive ensemble featuring a knee-length flared Chanderi silk kurthi adorned with gota patti detailing, paired with matching cigarette pants and a hand-painted floral dupatta.",
    fabric: "Pure Handloom Chanderi Silk with Cotton Malmal Lining",
    craftsmanship: "Fine gota border lace hand-stitched along hemline and yoke.",
    details: [
      "V-neckline highlighted with subtle metallic zari threadwork",
      "Semi-elasticated pants with comfortable pocket detailing",
      "Includes 2.5m hand-block printed tissue dupatta",
      "Bespoke fitting available upon order"
    ],
    care: ["Dry clean recommended for first 2 washes", "Gentle cold hand wash thereafter"]
  },
  {
    id: "dw-05",
    sku: "DW-05",
    name: "The Runway Mirage Cape Ensemble",
    price: 38000,
    category: "fashion-shows",
    categoryName: "Fashion Shows & Events",
    badge: "Runway Collection",
    isFeatured: true,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["S", "M", "L", "Custom Measure"],
    description: "Conceived for high-profile fashion showcases and gala stages. Features an architectural pleated gown paired with a dramatic trailing metallic cape, created at the D-wings Makeover Studio.",
    fabric: "Duchess Satin and Sculpted Metallic Brocade",
    craftsmanship: "Architectural draping and couture shoulder pad structure.",
    details: [
      "Detachable dramatic runway cape (2.8m floor drape)",
      "High side-slit with reinforced inner finish",
      "Exclusively custom-tailored to buyer’s event specifications"
    ],
    care: ["Dry Clean Only"]
  },
  {
    id: "dw-06",
    sku: "DW-06",
    name: "Ivory Radiance Cutwork Aari Blouse",
    price: 12500,
    category: "designer-blouses",
    categoryName: "Designer Blouses",
    badge: "Artisan Classic",
    isFeatured: false,
    isNew: false,
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Custom Measure"],
    description: "Delicate ivory raw silk base adorned with tone-on-tone cutwork Aari embroidery, lustrous seed pearls, and subtle champagne gold zardozi highlights on the sleeves and collar.",
    fabric: "Pure Matka Raw Silk",
    craftsmanship: "Fine cutwork hand embroidery requiring exceptional needle accuracy.",
    details: [
      "Boat neck front with high scalloped sheer back",
      "Side invisible zipper with hook support",
      "Pre-shrunk silk fabric tailored with comfortable inner margins"
    ],
    care: ["Dry Clean Only"]
  },
  {
    id: "dw-07",
    sku: "DW-07",
    name: "Kashmiri Aari Embroidered Velvet Lehenga",
    price: 52000,
    category: "bridal-aari",
    categoryName: "Bridal & Aari Couture",
    badge: "Winter Bridal",
    isFeatured: false,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["S", "M", "L", "Custom Measure"],
    description: "Deep plum micro-velvet bridal ensemble hand-embroidered with traditional flora and paisley Aari stitches, finished with antique gold tilla thread and Swarovski crystal points.",
    fabric: "Royal Micro-Velvet and Silk Tissue",
    craftsmanship: "220 hours of heritage hand-embroidery by Coimbatore master artisans.",
    details: [
      "Double dupatta set (1 heavy embroidered velvet, 1 lightweight organza)",
      "Bespoke waist belt with embellished brooch clasp",
      "Full custom personalization including bridal initials embroidered on latkan"
    ],
    care: ["Professional Bridal Dry Cleaning Only"]
  },
  {
    id: "dw-08",
    sku: "DW-08",
    name: "Celeste Pre-Stitched Pleated Saree Gown",
    price: 21500,
    category: "saree-frocks",
    categoryName: "Saree Frocks & Gowns",
    badge: "Trending",
    isFeatured: false,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["XS", "S", "M", "L", "Custom Measure"],
    description: "A soft powder blue shimmer crepe saree gown with hand-pleated shoulder drape and embellished crystal brooch at the hip. Lightweight, effortless, and breathtaking in motion.",
    fabric: "Fluid Georgette Crepe with Micro-Pleated Silk Chiffon",
    craftsmanship: "Hand-pinned couture pleating guaranteed to never shift out of place.",
    details: [
      "Concealed zipper and adjustable inner hook system",
      "Comfort-fit stretch lining allowing natural stride",
      "Ideal for sangeet dance performances and evening parties"
    ],
    care: ["Dry Clean Only"]
  },
  {
    id: "dw-09",
    sku: "DW-09",
    name: "Emerald Silk Anarkali Kurthi Ensemble",
    price: 18900,
    category: "kurthi-sets",
    categoryName: "Kurthi Sets",
    badge: "Best Seller",
    isFeatured: false,
    isNew: false,
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Custom Measure"],
    description: "Jewel-toned emerald green pure silk Anarkali kurthi with 24 flares, accented with delicate golden dabka thread along the neckline and cuffs. Paired with churidar and zari woven organza dupatta.",
    fabric: "Pure Tussar Silk with Santoon Lining",
    craftsmanship: "Handcrafted yoke embroidery with heritage golden marodi stitches.",
    details: [
      "High round neck with teardrop keyhole detail",
      "Fitted sleeves with functional zari button closures",
      "Includes tailored churidar pants and woven banarasi border dupatta"
    ],
    care: ["Dry Clean Only"]
  },
  {
    id: "dw-10",
    sku: "DW-10",
    name: "Golden Hour Couture Runway Corset Gown",
    price: 42000,
    category: "fashion-shows",
    categoryName: "Fashion Shows & Events",
    badge: "Event Special",
    isFeatured: false,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["XS", "S", "M", "Custom Measure"],
    description: "Sculptural evening gown featuring an internal boned corset bodice in hand-woven metallic tissue, cascading into a sweeping structured trail. Created for fashion pageants and gala events.",
    fabric: "Metallic Tissue Silk with Tulle Underskirt",
    craftsmanship: "Precision French couture boning and bias drape cut.",
    details: [
      "Lace-up back corset fastening for micro-inch contouring",
      "Built-in bust support and secure waist cinch band",
      "Tailored at D-wings Studio Coimbatore for maximum stage impact"
    ],
    care: ["Professional Spot Clean / Dry Clean"]
  },
  {
    id: "dw-11",
    sku: "DW-11",
    name: "Rose Blush Aari Sheer Sleeve Blouse",
    price: 11800,
    category: "designer-blouses",
    categoryName: "Designer Blouses",
    badge: "New Arrival",
    isFeatured: false,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Custom Measure"],
    description: "Soft rose blush silk blouse designed with illusion sheer tulle sleeves detailed with trailing floral vine Aari needlework and glistening micro-cut dana beads.",
    fabric: "Pure Silk Satin and Fine French Illusion Tulle",
    craftsmanship: "Meticulous single-needle Aari work on delicate sheer netting.",
    details: [
      "Illusion sweetheart neckline with seamless tulle overlay",
      "Full elbow sleeve with intricate scalloped wrist cuff",
      "Padded lining with comfortable underarm gussets"
    ],
    care: ["Dry Clean Only"]
  },
  {
    id: "dw-12",
    sku: "DW-12",
    name: "Contemporary Pleated Saree Dress",
    price: 19500,
    category: "saree-frocks",
    categoryName: "Saree Frocks & Gowns",
    badge: "Cocktail Wear",
    isFeatured: false,
    isNew: false,
    images: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["S", "M", "L", "XL", "Custom Measure"],
    description: "A fresh interpretation of South Indian traditional drape converted into an effortless cocktail dress. Styled in rich copper champagne georgette with hand-pleated tiered flare.",
    fabric: "Heavy Italian Viscose Georgette",
    craftsmanship: "Permanent micro-accordion pleating with hand-stitched border accents.",
    details: [
      "Easy wrap-around waist with hidden fastener",
      "Asymmetric high-low hemline showcasing elegant footwear",
      "Custom bodice fitting by D-wings master tailors"
    ],
    care: ["Dry Clean Only"]
  }
];

export const SIZES_AVAILABLE = ["XS", "S", "M", "L", "XL", "Custom Measure"];
