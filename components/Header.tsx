import React, { useState } from 'react';
import { LogoIcon } from './icons/LogoIcon';
import { EyeIcon } from './icons/EyeIcon';
import { PencilSquareIcon } from './icons/PencilSquareIcon';
import { useTranslation } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';


interface HeaderProps {
    isAdminView: boolean;
    toggleView: () => void;
    setPage: (page: 'products' | 'analytics') => void;
}

const Header: React.FC<HeaderProps> = ({ isAdminView, toggleView, setPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useTranslation();

  const handleNav = (page: 'products' | 'analytics') => {
    setPage(page);
    setIsMenuOpen(false);
  };

  const handleToggle = () => {
    toggleView();
    setIsMenuOpen(false);
  }

  const handleAddProductClick = () => {
    handleNav('products');
    // Use a short timeout to ensure the #add-product element is rendered before scrolling
    setTimeout(() => {
        document.getElementById('add-product')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handlePublicProductsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsMenuOpen(false);
    // If we are on a product page, clear the hash to go back to the list view
    if (window.location.hash) {
      window.location.hash = '';
      // The hash change will trigger a re-render. We wait briefly for the DOM to update.
      setTimeout(() => {
        document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      // Already on the main page, just scroll
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
    }
  };


  const adminNavLinks = (
    <>
      <button onClick={() => handleNav('products')} className="text-slate-600 hover:text-cyan-600 transition-colors">{t('header.products')}</button>
      <button onClick={() => handleNav('analytics')} className="text-slate-600 hover:text-cyan-600 transition-colors">{t('header.analytics')}</button>
      <a href="mailto:yyzz9282189@gmail.com" className="text-slate-600 hover:text-cyan-600 transition-colors">{t('header.contact')}</a>
    </>
  );
  
  const publicNavLinks = (
    <>
      <a href="#products" onClick={handlePublicProductsClick} className="text-slate-600 hover:text-cyan-600 transition-colors">{t('header.products')}</a>
      <a href="mailto:yyzz9282189@gmail.com" className="text-slate-600 hover:text-cyan-600 transition-colors">{t('header.contact')}</a>
    </>
  );


  return (
    <header className="bg-white/80 backdrop-blur-lg shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <button onClick={() => isAdminView ? handleNav('products') : window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center space-x-2 rtl:space-x-reverse">
          <LogoIcon className="h-8 w-8 text-cyan-600" />
          <h1 className="text-2xl font-bold text-slate-900">{t('app.brandName')}</h1>
        </button>

        <nav className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
          {isAdminView ? adminNavLinks : publicNavLinks}
        </nav>

        <div className="hidden md:flex items-center space-x-4 rtl:space-x-reverse">
            {isAdminView && (
                <button onClick={handleAddProductClick} className="bg-cyan-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-cyan-700 transition-all">
                    {t('header.addProduct')}
                </button>
            )}
            <button onClick={handleToggle} className="bg-slate-100 text-slate-700 font-semibold px-4 py-2 rounded-lg hover:bg-slate-200 transition-all flex items-center space-x-2 rtl:space-x-reverse">
                {isAdminView ? <EyeIcon className="h-5 w-5" /> : <PencilSquareIcon className="h-5 w-5" />}
                <span>{isAdminView ? t('header.previewSite') : t('header.adminPanel')}</span>
            </button>
            <LanguageSwitcher />
        </div>
        
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open menu" aria-expanded={isMenuOpen}>
          <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path></svg>
        </button>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white px-6 pb-4">
          <nav className="flex flex-col space-y-4 text-center">
            {isAdminView ? adminNavLinks : publicNavLinks}
             <div className="flex flex-col space-y-4 items-center">
                {isAdminView && (
                    <button onClick={handleAddProductClick} className="w-full bg-cyan-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-cyan-700 transition-all">
                        {t('header.addProduct')}
                    </button>
                )}
                <button onClick={handleToggle} className="w-full bg-slate-100 text-slate-700 font-semibold px-4 py-2 rounded-lg hover:bg-slate-200 transition-all flex items-center justify-center space-x-2 rtl:space-x-reverse">
                    {isAdminView ? <EyeIcon className="h-5 w-5" /> : <PencilSquareIcon className="h-5 w-5" />}
                    <span>{isAdminView ? t('header.previewSite') : t('header.adminPanel')}</span>
                </button>
                <LanguageSwitcher />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;