import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ rating = 0, numReviews, size = 'sm' }) => {
  const stars = [1, 2, 3, 4, 5];

  const starSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center">
        {stars.map((star) => (
          <Star
            key={star}
            className={`${starSizes[size] || starSizes.sm} ${
              rating >= star
                ? 'text-amber-400 fill-amber-400'
                : rating >= star - 0.5
                ? 'text-amber-400 fill-amber-400/50'
                : 'text-slate-600'
            }`}
          />
        ))}
      </div>
      {numReviews !== undefined && (
        <span className="text-xs font-medium text-slate-400">
          ({numReviews} {numReviews === 1 ? 'review' : 'reviews'})
        </span>
      )}
    </div>
  );
};

export default RatingStars;
