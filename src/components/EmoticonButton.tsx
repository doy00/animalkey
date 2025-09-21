import React, { useState } from 'react';
import { specialChar } from '../utils/specialChar';

interface EmoticonButtonProps {
  emoticon: string;
  onClick: (emoticon: string) => void;
}

export const EmoticonButton: React.FC<EmoticonButtonProps> = ({ emoticon, onClick }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    onClick(emoticon);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const displayEmoticon = specialChar.toSafeAlternatives(emoticon);

  return (
    <button
      onClick={handleClick}
      className={`
        p-1 m-1 rounded-lg bg-white border-2 border-sky-light cursor-pointer
        hover:border-sky-main hover:bg-sky-lighter
        transition-all duration-200 text-sm
        ${isAnimating ? 'animate-copy-pulse bg-sky-main border-sky-dark' : ''}
      `}
      type="button"
    >
      {displayEmoticon}
    </button>
  );
};