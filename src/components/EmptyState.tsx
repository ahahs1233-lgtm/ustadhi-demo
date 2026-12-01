import React from 'react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  variant?: 'bookings' | 'favorites' | 'search';
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  variant = 'bookings',
}) => {
  return (
    <div className="bg-white rounded-[28px] p-8 md:p-12 text-center shadow-[0_14px_40px_-14px_rgba(75,42,123,0.1)] max-w-lg mx-auto my-6">
      {/* Pure CSS Architectural / Editorial Illustration */}
      <div
        className="relative w-32 h-28 mx-auto mb-6 flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="absolute w-24 h-24 rounded-full bg-[#E8DDF5] -top-1 right-2" />
        <div className="absolute w-16 h-16 rounded-full bg-[#FFE0D3] bottom-0 left-3" />
        {variant === 'bookings' && (
          <div className="relative z-10 w-20 h-24 rounded-2xl bg-white shadow-[0_10px_25px_-8px_rgba(75,42,123,0.22)] p-3 flex flex-col justify-between border border-[#E8DDF5]">
            <div className="flex items-center justify-between">
              <span className="w-3 h-3 rounded-full bg-[#FF8A5B]" />
              <span className="w-8 h-1.5 rounded-full bg-[#E8DDF5]" />
            </div>
            <div className="space-y-1.5">
              <div className="w-full h-2 rounded-full bg-[#FAF7FC]" />
              <div className="w-3/4 h-2 rounded-full bg-[#E8DDF5]" />
              <div className="w-1/2 h-2 rounded-full bg-[#FFE0D3]" />
            </div>
            <div className="w-full h-3 rounded-lg bg-[#4B2A7B]" />
          </div>
        )}
        {variant === 'favorites' && (
          <div className="relative z-10 w-20 h-20 rounded-[22px] bg-white shadow-[0_10px_25px_-8px_rgba(75,42,123,0.22)] flex items-center justify-center border border-[#E8DDF5]">
            <div className="w-8 h-8 rotate-45 bg-[#FF8A5B] rounded-sm relative">
              <div className="absolute -top-4 left-0 w-8 h-8 rounded-full bg-[#FF8A5B]" />
              <div className="absolute top-0 -left-4 w-8 h-8 rounded-full bg-[#FF8A5B]" />
            </div>
          </div>
        )}
        {variant === 'search' && (
          <div className="relative z-10 w-20 h-20 rounded-full bg-white shadow-[0_10px_25px_-8px_rgba(75,42,123,0.22)] flex items-center justify-center border-4 border-[#4B2A7B]">
            <div className="w-8 h-8 rounded-full bg-[#FFE0D3]" />
            <div className="absolute -bottom-2 -left-2 w-7 h-2.5 rounded-full bg-[#FF8A5B] -rotate-45" />
          </div>
        )}
      </div>

      <h3 className="font-display text-xl font-bold text-[#2E1A4D] mb-2">
        {title}
      </h3>
      <p className="text-sm text-[#7A6C93] leading-relaxed mb-6">
        {description}
      </p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#4B2A7B] text-white text-sm font-semibold hover:bg-[#2E1A4D] active:scale-[0.98] transition-all cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
