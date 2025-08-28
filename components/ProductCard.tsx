import React, { useState, useEffect, useRef } from 'react';
import type { Product } from '../types';
import { TrashIcon } from './icons/TrashIcon';
import { PencilSquareIcon } from './icons/PencilSquareIcon';
import { useTranslation } from '../contexts/LanguageContext';
import StarRating from './StarRating';
import { ThreeDotsIcon } from './icons/ThreeDotsIcon';
import { PhotoIcon } from './icons/PhotoIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

interface ProductCardProps {
  product: Product;
  onDelete?: (product: Product) => void;
  onViewDetails?: (productId: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onDelete, onViewDetails }) => {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const categoryColorMap: { [key: string]: string } = {
    'stories_novels': 'bg-cyan-100 text-cyan-800',
    'kids_coloring': 'bg-amber-100 text-amber-800',
  };

  const categoryColor = categoryColorMap[product.category] || 'bg-slate-100 text-slate-800';
  
  const isAdminView = !!onDelete;

  const averageRating = product.comments.length > 0
    ? product.comments.reduce((sum, comment) => sum + comment.rating, 0) / product.comments.length
    : 0;
    
  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [product.imageUrl]);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
  };


  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopyStatus(t('productCard.copied'));
      setTimeout(() => {
        setCopyStatus('');
        setIsMenuOpen(false); // Close menu after copying
      }, 1500);
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  };

  const handleCopyProductLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    const link = `${window.location.origin}${window.location.pathname}#product/${product.id}`;
    handleCopy(link);
  };

  const handleCopyStoreLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    const link = `${window.location.origin}${window.location.pathname}`;
    handleCopy(link);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  const cardContent = (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg hover:ring-2 hover:ring-cyan-500/50 flex flex-col h-full relative">
      {!isAdminView && (
        <div className="absolute top-4 end-4 z-10" ref={menuRef}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              setIsMenuOpen(!isMenuOpen);
            }}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            aria-label="Product options"
            aria-haspopup="true"
            aria-expanded={isMenuOpen}
          >
            <ThreeDotsIcon className="h-5 w-5" />
          </button>
          {isMenuOpen && (
            <div className="absolute end-0 mt-2 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none py-1 origin-top-right text-start">
              {copyStatus ? (
                 <span className="block px-4 py-2 text-sm text-green-600 font-semibold">{copyStatus}</span>
              ) : (
                <>
                  <button onClick={handleCopyProductLink} className="w-full text-left block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">
                    {t('productCard.copyProductLink')}
                  </button>
                  <button onClick={handleCopyStoreLink} className="w-full text-left block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">
                    {t('productCard.copyStoreLink')}
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      )}
      
      <div className="w-full h-48 bg-slate-100 relative">
        {product.imageUrl && !imageError ? (
          <>
            {!imageLoaded && (
              <div className="absolute inset-0 bg-slate-200 animate-pulse" aria-hidden="true"></div>
            )}
            <img
              src={product.imageUrl}
              alt={product.name}
              className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              loading="lazy"
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
          </>
        ) : (
          <div className="flex items-center justify-center h-full" aria-label="Product image placeholder">
            <PhotoIcon className="h-16 w-16 text-slate-300" />
          </div>
        )}
      </div>


      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-slate-900 mb-2">{product.name}</h3>
        <p className="text-slate-600 text-sm break-words">{product.description}</p>
        
        <div className="mt-auto pt-6">
          <div className="flex justify-between items-center text-slate-500 mb-4">
            <span className={`font-semibold px-2 py-1 rounded-full text-xs ${categoryColor}`}>
                {t(`categories.${product.category}`)}
            </span>
            {isAdminView && <span className="text-xs font-mono">ID: {product.id}</span>}
          </div>
            
          <div className="border-t border-slate-100 pt-4">
            {isAdminView ? (
              <div className="flex items-center space-x-2 rtl:space-x-reverse w-full justify-end">
                <button 
                  onClick={(e) => { e.stopPropagation(); alert('Edit functionality coming soon!') }}
                  className="flex items-center text-slate-600 font-semibold px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors"
                  aria-label={`Edit ${product.name}`}
                >
                  <PencilSquareIcon className="h-5 w-5 me-2" />
                  {t('productCard.edit')}
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); onDelete && onDelete(product); }} 
                  className="flex items-center text-red-600 font-semibold px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
                  aria-label={`Delete ${product.name}`}
                >
                  <TrashIcon className="h-5 w-5 me-2"/>
                  {t('productCard.delete')}
                </button>
              </div>
            ) : (
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <StarRating rating={averageRating} reviewCount={product.comments.length} />
                        <span className="text-2xl font-bold text-slate-800">${product.price}</span>
                    </div>
                    <button
                        onClick={() => onViewDetails && onViewDetails(product.id)}
                        className="w-full flex items-center justify-center bg-cyan-600/10 text-cyan-700 font-semibold px-4 py-2 rounded-lg hover:bg-cyan-600 hover:text-white transition-all text-sm group"
                        aria-label={`View details for ${product.name}`}
                    >
                        {t('productCard.viewDetails')}
                        <ArrowRightIcon className="ms-2 rtl:ms-0 rtl:me-2 h-4 w-4 transform transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </button>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
  
  return cardContent;
};

export default ProductCard;