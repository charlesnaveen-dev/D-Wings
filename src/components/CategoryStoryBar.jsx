import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';

const CategoryStoryBar = () => {
  const storyItems = [
    ...CATEGORIES.filter((c) => c.id !== 'all').map((cat) => ({
      id: cat.id,
      label: cat.shortName || cat.name,
      to: `/shop?category=${cat.id}`,
      image: cat.image,
    })),
    {
      id: 'new-arrivals',
      label: 'New Arrivals',
      to: '/shop?sort=newest',
      image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85',
    },
    {
      id: 'lookbook',
      label: 'Lookbook',
      to: '/lookbook',
      image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85',
    },
  ];

  return (
    <section
      aria-label="Quick category navigation"
      className="w-full bg-white py-3.5 sm:py-4 border-b border-dw-border-light"
    >
      <div className="max-w-[980px] mx-auto px-[15px] sm:px-6">
        <div className="flex items-start lg:justify-center gap-3.5 sm:gap-5 overflow-x-auto no-scrollbar">
          {storyItems.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="group flex flex-col items-center flex-shrink-0 text-center w-[74px] sm:w-[96px] lg:w-[116px]"
            >
              <div className="w-[72px] h-[72px] sm:w-[92px] sm:h-[92px] lg:w-[112px] lg:h-[112px] rounded-full p-[3px] border border-dw-dark/80 group-hover:border-dw-gold-deep transition-colors duration-200 bg-white">
                <div className="w-full h-full rounded-full overflow-hidden bg-dw-surface">
                  <img
                    src={item.image}
                    alt={item.label}
                    loading="eager"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <span className="mt-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.04em] text-dw-dark group-hover:text-dw-gold-deep transition-colors leading-tight line-clamp-2">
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
