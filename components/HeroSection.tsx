import React from 'react';
import { useTranslation } from '../contexts/LanguageContext';

const HeroSection: React.FC = () => {
  const { t } = useTranslation();

  const handleScrollToProducts = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-6 text-center bg-white/20 backdrop-blur-sm py-12 md:py-16 rounded-3xl shadow-lg">
        <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
          {t('hero.title')}
        </h2>
        <p className="mt-4 text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
          {t('hero.subtitle')}
        </p>
        <div className="mt-8 flex justify-center gap-4 flex-col sm:flex-row">
          <a
            href="#products"
            onClick={handleScrollToProducts}
            className="bg-cyan-600 text-white font-bold px-8 py-3 rounded-lg hover:bg-cyan-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            {t('hero.ctaExplore')}
          </a>
          <a href="mailto:yyzz9282189@gmail.com" className="bg-slate-100 text-slate-700 font-semibold px-8 py-3 rounded-lg hover:bg-slate-200 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
            {t('hero.ctaContact')}
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;