import React from 'react';
import type { Product, Comment } from '../types';
import { useTranslation } from '../contexts/LanguageContext';
import StarRating from './StarRating';
import CommentSection from './CommentSection';
import { PhotoIcon } from './icons/PhotoIcon';
import { TwitterIcon } from './icons/TwitterIcon';
import { FacebookIcon } from './icons/FacebookIcon';


interface ProductPageProps {
  product: Product;
  onBack: () => void;
  onGumroadClick: (productId: number) => void;
  onAddComment: (productId: number, comment: Omit<Comment, 'id' | 'createdAt'>) => void;
}

const ShieldCheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" />
    </svg>
);


const ProductPage: React.FC<ProductPageProps> = ({ product, onBack, onGumroadClick, onAddComment }) => {
  const { t } = useTranslation();
  
  const averageRating = product.comments.length > 0
    ? product.comments.reduce((sum, comment) => sum + comment.rating, 0) / product.comments.length
    : 0;

  const pageUrl = window.location.href;
  const shareText = t('productPage.shareText').replace('{productName}', product.name);
  
  const twitterShareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(shareText)}`;
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;

  const productDetailsContent = (isCentered: boolean) => (
    <div className={`space-y-6 ${isCentered ? 'text-center' : 'text-left rtl:text-right'}`}>
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">{product.name}</h1>
      <div className={`flex items-center space-x-4 rtl:space-x-reverse ${isCentered ? 'justify-center' : ''}`}>
        <StarRating rating={averageRating} />
        <span className="text-slate-500 text-sm">({product.comments.length} {t('productCard.reviews')})</span>
      </div>
      <p className="text-lg text-slate-600">{product.description}</p>
      <div className={`flex items-baseline ${isCentered ? 'justify-center' : ''}`}>
          <span className="text-5xl font-bold text-slate-800">${product.price}</span>
      </div>
      <a
        href={product.gumroadLink}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onGumroadClick(product.id)}
        className="w-full flex items-center justify-center bg-slate-800 text-white font-bold px-8 py-4 rounded-lg hover:bg-slate-900 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
      >
        <ShieldCheckIcon className="h-6 w-6 me-2" />
        {t('productPage.buyNow')}
      </a>

      {/* Share Section */}
      <div className="pt-6 border-t border-slate-200/80">
        <div className="flex items-center justify-center space-x-4 rtl:space-x-reverse">
            <span className="text-sm font-semibold text-slate-600">{t('productPage.shareOn')}:</span>
            <a href={twitterShareUrl} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-sky-500 transition-colors" aria-label="Share on Twitter">
                <TwitterIcon className="h-7 w-7" />
            </a>
            <a href={facebookShareUrl} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-600 transition-colors" aria-label="Share on Facebook">
                <FacebookIcon className="h-7 w-7" />
            </a>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-12 sm:py-20">
      <div className="container mx-auto px-6">
        {product.imageUrl ? (
          <div className="max-w-6xl mx-auto">
            <button onClick={onBack} className="text-slate-600 hover:text-cyan-600 font-semibold transition-colors">
              &larr; {t('productPage.backToProducts')}
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mt-8">
              <div className="aspect-[4/3] bg-white/30 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div>
                {productDetailsContent(false)}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <button onClick={onBack} className="mb-8 text-slate-600 hover:text-cyan-600 font-semibold transition-colors">
              &larr; {t('productPage.backToProducts')}
            </button>
            <div className="flex flex-col items-center text-center">
                <div className="w-full max-w-sm h-64 bg-slate-100 rounded-2xl flex items-center justify-center mb-8 shadow-inner" aria-label="Product image placeholder">
                    <PhotoIcon className="h-24 w-24 text-slate-300" />
                </div>
                <div className="w-full max-w-lg">
                    {productDetailsContent(true)}
                </div>
            </div>
          </div>
        )}
        
        <div className="max-w-4xl mx-auto mt-16 pt-12 border-t border-slate-200">
          <CommentSection product={product} onAddComment={onAddComment} />
        </div>
      </div>
    </section>
  );
};

export default ProductPage;