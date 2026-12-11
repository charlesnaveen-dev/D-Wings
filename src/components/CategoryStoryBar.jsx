import React from 'react';
import { Link } from 'react-router-dom';

const STORY_COLLECTION_ITEMS = [
  {
    id: 'bridal-aari',
    label: 'Bridal & Aari',
    to: '/shop?category=bridal-aari',
    image:
      'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=85',
    objectPosition: 'object-[50%_12%]',
    alt: 'Bridal & Aari — Indian bridal couture with intricate embroidery',
  },
  {
    id: 'designer-blouses',
    label: 'Blouses',
    to: '/shop?category=designer-blouses',
    image:
      'https://images.unsplash.com/photo-1740431377901-c2f28d50c759?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=85',
    objectPosition: 'object-[50%_16%]',
    alt: 'Blouses — Hand-embellished designer blouse showcased on model',
  },
  {
    id: 'saree-frocks',
    label: 'Saree Frocks',
    to: '/shop?category=saree-frocks',
    image:
      'https://images.unsplash.com/photo-1672985353396-d783a6693bbd?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=85',
    objectPosition: 'object-[50%_10%]',
    alt: 'Saree Frocks — Champagne draped saree gown silhouette',
  },
  {
    id: 'kurthi-sets',
    label: 'Kurthi Sets',
    to: '/shop?category=kurthi-sets',
    image:
      'https://images.unsplash.com/photo-1765529374927-052599af9c82?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=85',
    objectPosition: 'object-[50%_12%]',
    alt: 'Kurthi Sets — Designer ethnic kurti ensemble in warm studio light',
  },
  {
    id: 'fashion-shows',
    label: 'Runway & Events',
    to: '/shop?category=fashion-shows',
    image:
      'https://images.unsplash.com/photo-1794893552835-acb0dcef5f44?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=85',
    objectPosition: 'object-[50%_45%]',
    alt: 'Runway & Events — Full-length Indian couture ensemble',
  },
  {
    id: 'new-arrivals',
    label: 'New Arrivals',
    to: '/shop?sort=newest',
    image:
      'https://images.unsplash.com/photo-1749317776479-152916e4c158?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=85',
    objectPosition: 'object-[50%_14%]',
    alt: 'New Arrivals — Contemporary warm-toned editorial couture portrait',
  },
  {
    id: 'lookbook',
    label: 'Lookbook',
    to: '/lookbook',
    image:
      'https://images.unsplash.com/photo-1708182564325-fb1d3a3864d3?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=85',
    objectPosition: 'object-[50%_14%]',
    alt: 'Lookbook — D-wings designer silk editorial portrait',
  },
];

const CategoryStoryBar = () => {
  return (
    <section
      aria-label="Quick category navigation"
      className="w-full bg-white py-3.5 sm:py-4 border-b border-dw-border-light"
    >
      <div className="max-w-[1040px] mx-auto px-[15px] sm:px-6">
        <div className="flex items-start lg:justify-center gap-3.5 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory lg:snap-none scroll-pl-[15px]">
          {STORY_COLLECTION_ITEMS.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="group flex flex-col items-center flex-shrink-0 text-center w-[74px] sm:w-[96px] lg:w-[118px] snap-start"
            >
              <div className="w-[72px] h-[72px] sm:w-[92px] sm:h-[92px] lg:w-[116px] lg:h-[116px] aspect-square rounded-full p-[3px] sm:p-[4px] border border-dw-dark/85 group-hover:border-dw-gold-deep transition-colors duration-200 bg-white">
                <div className="w-full h-full rounded-full overflow-hidden bg-dw-beige">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="async"
                    width={116}
                    height={116}
                    className={`w-full h-full block object-cover ${item.objectPosition} [filter:sepia(0.05)_saturate(0.96)_contrast(1.02)] transition-transform duration-500 group-hover:scale-105`}
                  />
                </div>
              </div>
              <span className="mt-2 text-[10px] sm:text-[11px] lg:text-[12px] font-normal uppercase tracking-[0.05em] text-dw-dark group-hover:text-dw-gold-deep transition-colors leading-[1.3] line-clamp-2">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryStoryBar;
