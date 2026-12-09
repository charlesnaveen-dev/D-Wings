import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useWishlist } from '../context/WishlistContext';
import ProductGrid from '../components/ProductGrid';
import QuickViewModal from '../components/QuickViewModal';
import SizeGuideModal from '../components/SizeGuideModal';

const Wishlist = () => {
  const { wishlist, wishlistCount } = useWishlist();
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  return (
    <div className="bg-white pb-16">
      <div className="site-container pt-6 sm:pt-10 space-y-8">
        <nav aria-label="Breadcrumb" className="text-[12.5px] text-dw-muted flex items-center gap-1.5">
          <Link to="/" className="hover:text-dw-dark">Home</Link>
          <ChevronRight size={13} />
          <span className="text-dw-dark">Wishlist</span>
        </nav>

        <div className="text-center max-w-2xl mx-auto space-y-2 pb-4 border-b border-dw-border">
          <h1 className="font-serif text-[28px] sm:text-[36px] font-normal text-dw-dark">
            Saved Creations
          </h1>
          <p className="text-[13px] text-dw-muted">
            {wishlistCount === 0
              ? 'No garments saved yet'
              : `${wishlistCount} ${wishlistCount === 1 ? 'creation' : 'creations'} saved in your studio shortlist`}
          </p>
        </div>

        {savedProducts.length === 0 ? (
          <div className="text-center py-16 px-4 bg-dw-surface border border-dw-border rounded-media space-y-4">
            <Heart size={38} strokeWidth={1.3} className="mx-auto text-dw-muted" />
            <div className="space-y-1.5">
              <p className="font-serif text-2xl text-dw-dark">Your wishlist is empty</p>
              <p className="text-[13px] text-dw-muted max-w-md mx-auto">
                Save your favourite bridal lehengas, Aari blouses, and pre-pleated saree frocks to compare or book a studio trial.
              </p>
            </div>
            <div className="pt-2">
              <Link to="/shop" className="btn-dw-primary px-8">
                Explore Collections
              </Link>
            </div>
          </div>
        ) : (
          <ProductGrid
            products={savedProducts}
            onQuickView={(prod) => setQuickViewProduct(prod)}
            columns={4}
          />
        )}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />
    </div>
  );
};

export default Wishlist;
