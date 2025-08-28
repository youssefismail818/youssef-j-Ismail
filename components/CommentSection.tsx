import React, { useState } from 'react';
import type { Product, Comment } from '../types';
import { useTranslation } from '../contexts/LanguageContext';
import StarRating from './StarRating';

interface CommentSectionProps {
  product: Product;
  onAddComment: (productId: number, comment: Omit<Comment, 'id' | 'createdAt'>) => void;
}

const CommentSection: React.FC<CommentSectionProps> = ({ product, onAddComment }) => {
  const { t, locale } = useTranslation();
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(0);
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !text || rating === 0) {
      alert(t('productPage.alertAllFields'));
      return;
    }
    onAddComment(product.id, { author, text, rating });
    
    setSuccessMessage(t('productPage.reviewSuccessMessage'));
    setAuthor('');
    setText('');
    setRating(0);
    setTimeout(() => {
        setSuccessMessage('');
    }, 4000);
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
  }

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-3xl font-bold text-slate-800 mb-8">{t('productPage.reviewsTitle')}</h2>
        {product.comments.length > 0 ? (
          <div className="space-y-6">
            {product.comments.map(comment => (
              <div key={comment.id} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-slate-900">{comment.author}</p>
                    <p className="text-sm text-slate-500">{formatDate(comment.createdAt)}</p>
                  </div>
                  <StarRating rating={comment.rating} />
                </div>
                <p className="mt-4 text-slate-700">{comment.text}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-500">{t('productPage.noReviews')}</p>
        )}
      </div>

      <div className="bg-white p-8 rounded-lg shadow-md">
        <h3 className="text-2xl font-bold text-slate-800 mb-6">{t('productPage.addReviewTitle')}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          {successMessage && (
            <div className="bg-green-100 border-l-4 rtl:border-l-0 rtl:border-r-4 border-green-500 text-green-800 p-4 rounded-lg" role="alert">
              <p>{successMessage}</p>
            </div>
          )}
          <div className="space-y-2">
            <label htmlFor="author" className="text-sm font-semibold text-slate-700">{t('productPage.yourNameLabel')}</label>
            <input type="text" id="author" value={author} onChange={e => setAuthor(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition" placeholder={t('productPage.yourNamePlaceholder')} />
          </div>
          <div className="space-y-2">
            <label htmlFor="text" className="text-sm font-semibold text-slate-700">{t('productPage.yourReviewLabel')}</label>
            <textarea id="text" value={text} onChange={e => setText(e.target.value)} rows={4} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition" placeholder={t('productPage.yourReviewPlaceholder')}></textarea>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">{t('productPage.yourRatingLabel')}</label>
            <StarRating rating={rating} onRatingChange={setRating} isInteractive />
          </div>
          <div>
            <button type="submit" className="w-full bg-cyan-600 text-white font-bold px-8 py-3 rounded-lg hover:bg-cyan-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              {t('productPage.submitReview')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CommentSection;