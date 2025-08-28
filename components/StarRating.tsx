import React from 'react';
import { useTranslation } from '../contexts/LanguageContext';

interface StarRatingProps {
  rating: number;
  onRatingChange?: (rating: number) => void;
  isInteractive?: boolean;
  reviewCount?: number;
}

const Star: React.FC<{ filled: boolean, isInteractive?: boolean, onClick?: () => void, onKeyDown?: (e: React.KeyboardEvent) => void, tabIndex?: number, role?: string, ariaLabel?: string }> = ({ filled, isInteractive, ...props }) => {
  const starClass = `w-6 h-6 transition-colors ${
    filled ? 'text-amber-400' : 'text-slate-300'
  } ${
    isInteractive ? 'hover:text-amber-500 cursor-pointer' : ''
  }`;

  return (
    <svg 
      className={starClass} 
      fill="currentColor" 
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
};


const StarRating: React.FC<StarRatingProps> = ({ rating, onRatingChange, isInteractive = false, reviewCount }) => {
    const { t } = useTranslation();

    const handleKeyDown = (e: React.KeyboardEvent, starValue: number) => {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            onRatingChange?.(starValue);
        }
    };
    
    if (isInteractive) {
        return (
            <div className="flex space-x-1 rtl:space-x-reverse" role="radiogroup" aria-label={t('productPage.yourRatingLabel')}>
                {[1, 2, 3, 4, 5].map((starValue) => (
                    <Star 
                        key={starValue} 
                        filled={starValue <= rating} 
                        isInteractive={true}
                        onClick={() => onRatingChange?.(starValue)}
                        onKeyDown={(e) => handleKeyDown(e, starValue)}
                        tabIndex={0}
                        role="radio"
                        aria-checked={starValue === rating}
                        ariaLabel={`${starValue} star`}
                    />
                ))}
            </div>
        );
    }

    return (
        <div className="flex items-center space-x-2 rtl:space-x-reverse" aria-label={`Rating: ${rating.toFixed(1)} out of 5 stars`}>
             <div className="flex">
                {[1, 2, 3, 4, 5].map((starValue) => (
                    <Star key={starValue} filled={starValue <= rating} />
                ))}
            </div>
            {reviewCount !== undefined && (
                <span className="text-sm text-slate-500">
                    ({reviewCount})
                </span>
            )}
        </div>
    );
};

export default StarRating;
