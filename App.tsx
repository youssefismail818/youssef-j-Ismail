import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer';
import type { Product, Comment } from './types';
import ProductManagement from './components/ProductManagement';
import AnalyticsPage from './components/AnalyticsPage';
import ProductList from './components/ProductList';
import { PRODUCTS as initialProducts } from './constants';
import { useTranslation } from './contexts/LanguageContext';
import ProductPage from './components/ProductPage';
import ScrollToTopButton from './components/ScrollToTopButton';

const App: React.FC = () => {
  const [isAdminView, setIsAdminView] = useState(false);
  const [page, setPage] = useState<'products' | 'analytics'>('products');
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [siteVisits, setSiteVisits] = useState(0);
  const [showScroll, setShowScroll] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    // Track site visits using localStorage for persistence
    const currentVisits = parseInt(localStorage.getItem('siteVisits') || '0', 10);
    const newVisits = currentVisits + 1;
    localStorage.setItem('siteVisits', newVisits.toString());
    setSiteVisits(newVisits);
  }, []); // Empty dependency array ensures this runs only once on app mount

  useEffect(() => {
    document.title = t('app.title');
  }, [t]);
  
  useEffect(() => {
    const checkScrollTop = () => {
      // Show button when page is scrolled down
      if (!showScroll && window.pageYOffset > 300) {
        setShowScroll(true);
      } else if (showScroll && window.pageYOffset <= 300) {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#product/')) {
        const productId = parseInt(hash.replace('#product/', ''), 10);
        // Only update if the selected product is different, or not set yet
        if (!selectedProduct || selectedProduct.id !== productId) {
          const product = products.find(p => p.id === productId);
          if (product) {
            setSelectedProduct(product);
          } else {
            // Product not found, clear hash
            window.location.hash = '';
          }
        }
      } else {
        // Hash is empty or invalid, clear selection
        if (selectedProduct) {
          setSelectedProduct(null);
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Run on initial load

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [products, selectedProduct]);


  const handleSetPage = (newPage: 'products' | 'analytics') => {
    setPage(newPage);
    window.location.hash = ''; // This will trigger the effect to clear selectedProduct
    setIsAdminView(true); 
  };

  const handleGumroadClick = (productId: number) => {
    setProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === productId ? { ...p, clicks: p.clicks + 1 } : p
      )
    );
  };

  const handleViewDetails = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      // Set hash. The useEffect listener will handle setting the state.
      window.location.hash = `product/${productId}`;
      
      // Increment views only when navigating via this function
      setProducts(prevProducts =>
        prevProducts.map(p =>
          p.id === productId ? { ...p, views: p.views + 1 } : p
        )
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddComment = (productId: number, comment: Omit<Comment, 'id' | 'createdAt'>) => {
    const newComment: Comment = {
      ...comment,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    setProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === productId ? { ...p, comments: [newComment, ...p.comments] } : p
      )
    );
  };
  
  const handleToggleView = () => {
    setIsAdminView(!isAdminView);
    window.location.hash = ''; // This will trigger the effect to clear selectedProduct
  }

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans transition-colors duration-300">
      <Header
        isAdminView={isAdminView}
        toggleView={handleToggleView}
        setPage={handleSetPage}
      />
      <main>
        {isAdminView ? (
          <>
            {page === 'products' && <ProductManagement products={products} setProducts={setProducts} />}
            {page === 'analytics' && <AnalyticsPage products={products} siteVisits={siteVisits} />}
          </>
        ) : selectedProduct ? (
          <ProductPage 
            product={selectedProduct}
            onBack={() => { window.location.hash = ''; }}
            onGumroadClick={handleGumroadClick}
            onAddComment={handleAddComment}
          />
        ) : (
          <>
            <HeroSection />
            <section id="products" className="py-16 sm:py-24">
              <ProductList products={products} onViewDetails={handleViewDetails} />
            </section>
          </>
        )}
      </main>
      <Footer />
      <ScrollToTopButton isVisible={showScroll} />
    </div>
  );
};

export default App;